import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import {
  RaceSimulation, DriverRaceData, RadioMessage, RaceSession, SimConfig,
  TyreCompound, RaceFlag,
} from './data/simulation';
import { Driver, drivers as driverList } from './data/teams';
import { circuits, CircuitLayout } from './data/circuits';
import { getPointOnCircuit } from './data/tracks';
import { RaceHeader } from './components/RaceHeader';
import { Leaderboard } from './components/Leaderboard';
import { TrackMap } from './components/TrackMap';
import { WeatherPanel } from './components/WeatherPanel';
import { RadioFeed } from './components/RadioFeed';
import { DriverDetail } from './components/DriverDetail';
import { GapChart } from './components/GapChart';
import { SpeedTrap } from './components/SpeedTrap';
import { TyreStrategy } from './components/TyreStrategy';
import { BattleIndicator } from './components/BattleIndicator';
import { VenueSelector, VenueSelection } from './components/VenueSelector';
import { ReplayTimeline } from './components/ReplayTimeline';
import { UpcomingRacePlaceholder } from './components/UpcomingRacePlaceholder';
import { getRaceStatus, RaceStatus } from './utils/raceStatus';
import { fetchOpenF1Race, OF1RaceData, OF1RaceFrame, OF1Driver } from './utils/openf1';
import {
  Play, Pause, SkipForward, Settings, Monitor, Maximize2, X, Info,
  MapPin, User, BarChart3, Film, Loader2,
} from 'lucide-react';

type DashboardView = 'full' | 'leaderboard' | 'driver' | 'strategy';

const DEFAULT_DATE  = '2025-05-25'; // Monaco 2025

const defaultConfig: SimConfig = {
  circuit: circuits['monaco'],
  mode:    'HISTORICAL',
  year:    2025,
  gpName:  'Monaco Grand Prix',
};

// ─── Helpers outside component ────────────────────────────────────────────────

function fmtMs(ms: number | null): string {
  if (!ms || ms <= 0) return '—';
  const m  = Math.floor(ms / 60000);
  const ss = ((ms % 60000) / 1000).toFixed(3);
  return `${m}:${ss.padStart(6, '0')}`;
}
function fmtGap(ms: number): string {
  if (ms <= 0) return 'LEADER';
  if (ms >= 60000) return `+${Math.floor(ms / 60000)} LAP`;
  return `+${(ms / 1000).toFixed(3)}`;
}
function fmtElapsed(s: number): string {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, '0')}`;
}

function convertFrameToDriverData(
  frame:      OF1RaceFrame,
  of1Drivers: OF1Driver[],
  circuit:    CircuitLayout,
  totalLaps:  number,
): DriverRaceData[] {
  const result: DriverRaceData[] = [];

  for (const s of frame.standings) {
    // Match driver by car number
    const ourDriver = driverList.find(d => d.number === s.driverNumber);
    const of1Drv    = of1Drivers.find(d => d.driver_number === s.driverNumber);
    if (!ourDriver && !of1Drv) continue;

    const driver: Driver = ourDriver ?? {
      id:          s.driverNumber,
      name:        of1Drv?.full_name   ?? `#${s.driverNumber}`,
      shortName:   s.driverShort,
      number:      s.driverNumber,
      teamId:      'unknown',
      nationality: '',
      countryCode: '',
    };

    const compound: TyreCompound =
      s.compound === 'SOFT'  ? 'SOFT'  :
      s.compound === 'HARD'  ? 'HARD'  :
      s.compound === 'INTER' ? 'INTER' :
      s.compound === 'WET'   ? 'WET'   : 'MEDIUM';

    // Spread drivers on track by position (approximate)
    const base = (frame.lap / totalLaps) % 1;
    const offset = (1 - s.position / 22) * 0.04;
    const trackProg = Math.max(0, Math.min(0.99, base + offset));
    const trackPos  = getPointOnCircuit(circuit, trackProg);

    const spd = 170 + Math.floor(Math.random() * 150);

    result.push({
      driver,
      position:      s.position,
      lapNumber:     frame.lap,
      lastLapTime:   fmtMs(s.lastLapTimeMs),
      bestLapTime:   fmtMs(s.bestLapTimeMs),
      sector1: '—', sector2: '—', sector3: '—',
      gapToLeader:   fmtGap(s.gapToLeaderMs),
      gapToAhead:    '—',      // filled below
      pitStops:      s.pitStops,
      tyre: {
        compound,
        age:         s.tyreAge,
        wear:        Math.min(97, s.tyreAge * 3),
        temperature: 75 + Math.floor(Math.random() * 40),
      },
      telemetry: {
        speed:          spd,
        rpm:            7500 + Math.floor(Math.random() * 7000),
        gear:           spd > 280 ? 8 : spd > 230 ? 7 : spd > 170 ? 6 : 4,
        throttle:       60 + Math.floor(Math.random() * 40),
        brake:          Math.floor(Math.random() * 25),
        drs:            'DISABLED',
        ersDeployment:  Math.floor(Math.random() * 100),
        fuelRemaining:  Math.max(3, 100 - (frame.lap / totalLaps) * 97),
        batteryLevel:   10 + Math.floor(Math.random() * 90),
      },
      trackProgress: trackProg,
      trackPosition: trackPos,
      status:        s.isRetired ? 'DNF' : 'RACING',
      positionChange: 0,
    });
  }

  // Compute gapToAhead
  result.sort((a, b) => a.position - b.position);
  for (let i = 1; i < result.length; i++) {
    const gCurr = parseFloat(result[i].gapToLeader.replace('+', '')) || 0;
    const gPrev = parseFloat(result[i - 1].gapToLeader.replace('+', '')) || 0;
    const diff  = gCurr - gPrev;
    result[i].gapToAhead = diff > 0 ? `+${diff.toFixed(3)}` : '—';
  }

  return result;
}

function patchSessionWithFrame(
  base:      RaceSession,
  data:      OF1RaceData,
  frame:     OF1RaceFrame,
): RaceSession {
  const totalS   = data.totalLaps * Math.round(frame.elapsedS / Math.max(1, frame.lap));
  const remainS  = Math.max(0, totalS - frame.elapsedS);

  // Find fastest lap in standings
  let fastestMs: number | null = null;
  let fastestDrv = '—';
  for (const s of frame.standings) {
    if (s.bestLapTimeMs && (fastestMs === null || s.bestLapTimeMs < fastestMs)) {
      fastestMs  = s.bestLapTimeMs;
      fastestDrv = s.driverShort;
    }
  }

  const flagMap: Partial<Record<string, RaceFlag>> = {
    GREEN: 'GREEN', YELLOW: 'YELLOW', RED: 'RED',
    SAFETY_CAR: 'SAFETY_CAR', VSC: 'VSC', CHEQUERED: 'CHEQUERED',
  };

  return {
    ...base,
    mode:          'HISTORICAL',
    totalLaps:     data.totalLaps,
    currentLap:    frame.lap,
    elapsedTime:   fmtElapsed(frame.elapsedS),
    remainingTime: fmtElapsed(remainS),
    flag:          flagMap[frame.flag] ?? 'GREEN',
    fastestLap:    { driver: fastestDrv, time: fmtMs(fastestMs) },
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

const App: React.FC = () => {
  // Simulation
  const simRef = useRef<RaceSimulation | null>(null);
  const [drivers,  setDrivers]  = useState<DriverRaceData[]>([]);
  const [session,  setSession]  = useState<RaceSession | null>(null);
  const [radio,    setRadio]    = useState<RadioMessage[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [updateSpeed, setUpdateSpeed] = useState(500);

  // UI
  const [activeView, setActiveView] = useState<DashboardView>('full');
  const [showInfo,   setShowInfo]   = useState(true);
  const [showSettings,   setShowSettings]     = useState(false);
  const [showVenueSelector, setShowVenueSelector] = useState(false);
  const [selectedDriverId, setSelectedDriverId]   = useState<number | null>(null);
  const [currentCircuit, setCurrentCircuit] = useState<CircuitLayout>(circuits['monaco']);
  const [currentConfig,  setCurrentConfig]  = useState<SimConfig>(defaultConfig);

  // Race status & OpenF1
  const [raceStatus,  setRaceStatus]  = useState<RaceStatus>('COMPLETED');
  const [openF1Data,  setOpenF1Data]  = useState<OF1RaceData | null>(null);
  const [f1Drivers,   setF1Drivers]   = useState<DriverRaceData[] | null>(null);
  const [replayLap,   setReplayLap]   = useState<number>(1);
  const [isLoadingF1, setIsLoadingF1] = useState(false);
  const [avgLapTimeS, setAvgLapTimeS] = useState(92);

  // Upcoming race info
  const [upcomingInfo, setUpcomingInfo] = useState<{
    gpName: string; date: string; round: number; year: number;
  } | null>(null);

  // ── Active drivers: OpenF1 or simulation ──
  const activeDrivers = useMemo(
    () => f1Drivers ?? drivers,
    [f1Drivers, drivers],
  );

  // ── Init simulation ──
  const initSimulation = useCallback((config: SimConfig) => {
    simRef.current = new RaceSimulation(config);
    const state = simRef.current.getState();
    setDrivers(state.drivers);
    setSession(state.session);
    setRadio(state.radio);
    setSelectedDriverId(state.drivers[0]?.driver.id ?? null);
    setCurrentCircuit(config.circuit);
    setCurrentConfig(config);
    setIsPaused(false);
  }, []);

  // ── Simulation loop ──
  useEffect(() => {
    if (isPaused || !simRef.current || raceStatus === 'UPCOMING') return;
    const interval = setInterval(() => {
      if (simRef.current) {
        const state = simRef.current.tick();
        setDrivers(state.drivers);
        setSession(state.session);
        setRadio(state.radio);
      }
    }, updateSpeed);
    return () => clearInterval(interval);
  }, [isPaused, updateSpeed, raceStatus]);

  // ── Mount: default Monaco 2025 (COMPLETED) ──
  useEffect(() => {
    const status = getRaceStatus(DEFAULT_DATE);
    setRaceStatus(status);
    initSimulation(defaultConfig);

    if (status === 'COMPLETED') {
      setIsPaused(true);
      setIsLoadingF1(true);
      fetchOpenF1Race(2025, 'monaco').then(data => {
        setIsLoadingF1(false);
        if (!data) return;
        setOpenF1Data(data);
        const last = data.frames[data.frames.length - 1];
        if (!last) return;
        setReplayLap(data.totalLaps);
        setAvgLapTimeS(Math.round(last.elapsedS / Math.max(1, data.totalLaps)) || 92);
        setF1Drivers(convertFrameToDriverData(last, data.drivers, circuits['monaco'], data.totalLaps));
        setSession(prev => prev ? patchSessionWithFrame(prev, data, last) : null);
      });
    }
  // eslint-disable-next-line
  }, []);

  // ── Venue select ──
  const handleVenueSelect = useCallback(async (selection: VenueSelection) => {
    const status = getRaceStatus(selection.date);
    setRaceStatus(status);
    setOpenF1Data(null);
    setF1Drivers(null);
    setUpcomingInfo(null);
    setShowVenueSelector(false);

    if (status === 'UPCOMING') {
      setUpcomingInfo({ gpName: selection.gpName, date: selection.date, round: selection.round, year: selection.year });
      setCurrentCircuit(selection.circuit);
      setCurrentConfig({ circuit: selection.circuit, mode: 'LIVE', year: selection.year, gpName: selection.gpName });
      setIsPaused(true);
      return;
    }

    const config: SimConfig = {
      circuit:         selection.circuit,
      mode:            status === 'COMPLETED' ? 'HISTORICAL' : 'LIVE',
      year:            selection.year,
      gpName:          selection.gpName,
      historicalResult: selection.historicalResult,
    };
    initSimulation(config);

    if (status === 'COMPLETED') {
      setIsPaused(true);
      setIsLoadingF1(true);
      try {
        const data = await fetchOpenF1Race(selection.year, selection.circuit.id);
        if (data) {
          setOpenF1Data(data);
          const last = data.frames[data.frames.length - 1];
          if (last) {
            setReplayLap(data.totalLaps);
            setAvgLapTimeS(Math.round(last.elapsedS / Math.max(1, data.totalLaps)) || 92);
            setF1Drivers(convertFrameToDriverData(last, data.drivers, selection.circuit, data.totalLaps));
            setSession(prev => prev ? patchSessionWithFrame(prev, data, last) : null);
          }
        }
      } finally {
        setIsLoadingF1(false);
      }
    }
  }, [initSimulation]);

  // ── Replay seek ──
  const handleReplaySeek = useCallback((lap: number) => {
    const safeL = Math.max(1, lap);
    setReplayLap(safeL);

    if (openF1Data) {
      const frame = openF1Data.frames[safeL - 1];
      if (frame) {
        setF1Drivers(convertFrameToDriverData(frame, openF1Data.drivers, currentCircuit, openF1Data.totalLaps));
        setSession(prev => prev ? patchSessionWithFrame(prev, openF1Data, frame) : null);
      }
      return;
    }

    // Simulation seek
    if (!simRef.current || !session) return;
    setIsPaused(true);
    const freshSim = new RaceSimulation(currentConfig);
    const targetTicks = Math.floor((safeL / session.totalLaps) * 1200);
    for (let i = 0; i < targetTicks; i++) freshSim.tick();
    const state = freshSim.getState();
    setDrivers(state.drivers);
    setSession(state.session);
    setRadio(state.radio);
    simRef.current = freshSim;
  }, [openF1Data, currentCircuit, currentConfig, session]);

  // ── Driver select ──
  const handleSelectDriver = useCallback((d: DriverRaceData) => {
    setSelectedDriverId(d.driver.id);
  }, []);

  const selectedDriver = useMemo(
    () => activeDrivers.find(d => d.driver.id === selectedDriverId) ?? null,
    [activeDrivers, selectedDriverId],
  );

  if (!session && raceStatus !== 'UPCOMING') return null;

  const showTimeline    = raceStatus === 'COMPLETED' || (raceStatus === 'LIVE' && !!openF1Data);
  const gridHeight      = showTimeline ? 'calc(100vh - 192px)' : 'calc(100vh - 90px)';
  const totalLaps       = openF1Data?.totalLaps ?? session?.totalLaps ?? 60;

  const trackMapProps = {
    drivers:        activeDrivers,
    selectedDriverId,
    onSelectDriver: handleSelectDriver,
    circuit:        currentCircuit,
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">

      {/* ═══ Welcome Modal ═══ */}
      {showInfo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-card rounded-2xl max-w-2xl w-full p-6 border border-white/10 relative max-h-[90vh] overflow-y-auto">
            <button onClick={() => setShowInfo(false)} className="absolute top-4 right-4 text-f1-text-muted hover:text-white transition-colors">
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3 mb-5">
              <div className="bg-f1-red px-3 py-1.5 rounded">
                <span className="font-[Orbitron] text-lg font-black text-white">F1</span>
              </div>
              <div>
                <h2 className="font-[Orbitron] text-xl font-bold text-white">Live Dashboard</h2>
                <p className="text-xs text-f1-text-muted">2025 &amp; 2026 seasons · Real OpenF1 data · Video Sync</p>
              </div>
            </div>
            <div className="space-y-3 text-sm">
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3">
                <h3 className="font-bold text-emerald-400 mb-1 text-xs flex items-center gap-1.5">
                  🌐 Real Data from OpenF1
                </h3>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Completed races automatically load real lap-by-lap data from the OpenF1 public API — actual positions, lap times, tyre stints, and race flags. Upcoming races show a live countdown.
                </p>
              </div>
              <div className="bg-f1-red/5 border border-f1-red/10 rounded-lg p-3">
                <h3 className="font-bold text-f1-red mb-1 text-xs flex items-center gap-1.5">
                  <Film className="w-3 h-3" /> Video Sync — Replay Line
                </h3>
                <p className="text-[11px] text-white/60 leading-relaxed">
                  Watch a race replay video (F1TV, YouTube) alongside the dashboard. Drag the <strong className="text-white/80">red line</strong> at the bottom to sync with your video position — the dashboard jumps to that exact lap's real data.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[11px]">
                {[
                  ['✅ DONE badge','Race completed — loads real OpenF1 data'],
                  ['🔴 LIVE badge','Race is today — live simulation'],
                  ['🔵 UPCOMING','Future race — countdown timer + circuit info'],
                  ['📊 Seek scrubber','Drag the red line to any lap/minute'],
                  ['👤 Driver detail','Click any driver for full telemetry'],
                  ['⚙️ Settings','Change speed, layout, venue'],
                ].map(([t, d]) => (
                  <div key={t} className="bg-white/[0.03] rounded p-2">
                    <div className="font-bold text-white/70">{t}</div>
                    <div className="text-white/40 mt-0.5">{d}</div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setShowInfo(false)} className="mt-5 w-full bg-f1-red hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors font-[Orbitron] text-sm tracking-wider">
              ENTER RACE CONTROL
            </button>
          </div>
        </div>
      )}

      {/* ═══ Settings Modal ═══ */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={() => setShowSettings(false)}>
          <div className="glass-card rounded-xl max-w-sm w-full p-5 border border-white/10" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-[Orbitron] text-sm font-bold text-white">Settings</h3>
              <button onClick={() => setShowSettings(false)} className="text-f1-text-muted hover:text-white"><X className="w-4 h-4" /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-xs text-f1-text-muted font-mono mb-2 block">UPDATE SPEED</label>
                <div className="flex gap-2">
                  {[{label:'0.25x',value:2000},{label:'0.5x',value:1000},{label:'1x',value:500},{label:'2x',value:250},{label:'4x',value:125}].map(({label,value}) => (
                    <button key={value} onClick={() => setUpdateSpeed(value)}
                      className={`flex-1 py-2 rounded text-xs font-mono font-bold transition-all ${updateSpeed===value?'bg-f1-red text-white':'bg-white/5 text-f1-text-muted hover:bg-white/10'}`}>
                      {label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-f1-text-muted font-mono mb-2 block">DASHBOARD VIEW</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {label:'Full Dashboard',value:'full' as DashboardView,icon:<Monitor className="w-3.5 h-3.5"/>},
                    {label:'Leaderboard',value:'leaderboard' as DashboardView,icon:<Maximize2 className="w-3.5 h-3.5"/>},
                    {label:'Driver Focus',value:'driver' as DashboardView,icon:<User className="w-3.5 h-3.5"/>},
                    {label:'Strategy',value:'strategy' as DashboardView,icon:<BarChart3 className="w-3.5 h-3.5"/>},
                  ].map(({label,value,icon}) => (
                    <button key={value} onClick={() => {setActiveView(value);setShowSettings(false);}}
                      className={`py-2 px-3 rounded text-xs font-mono flex items-center gap-2 transition-all ${activeView===value?'bg-f1-red text-white':'bg-white/5 text-f1-text-muted hover:bg-white/10'}`}>
                      {icon}{label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs text-f1-text-muted font-mono mb-2 block">CURRENT VENUE</label>
                <div className="bg-white/[0.03] rounded-lg p-3">
                  <div className="text-sm text-white font-semibold">{currentConfig.gpName}</div>
                  <div className="text-[10px] text-f1-text-muted mt-1">{currentCircuit.name} · {currentConfig.year} · {raceStatus}</div>
                </div>
                <button onClick={() => {setShowSettings(false);setShowVenueSelector(true);}}
                  className="mt-2 w-full py-2 bg-f1-cyan/10 text-f1-cyan text-xs font-mono font-bold rounded-lg hover:bg-f1-cyan/20 transition-all flex items-center justify-center gap-2">
                  <MapPin className="w-3.5 h-3.5"/>CHANGE VENUE
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ═══ Venue Selector ═══ */}
      <VenueSelector
        isOpen={showVenueSelector}
        onClose={() => setShowVenueSelector(false)}
        onSelect={handleVenueSelect}
        currentCircuitId={currentCircuit.id}
      />

      {/* ═══ Main ═══ */}
      <div className="p-2 lg:p-3 space-y-2 lg:space-y-3 max-w-[1920px] mx-auto">

        {/* ── Top Bar ── */}
        <div className="flex items-center gap-2">
          <div className="flex-1 min-w-0">
            {session && (
              <RaceHeader session={session} onOpenVenueSelector={() => setShowVenueSelector(true)} />
            )}
            {raceStatus === 'UPCOMING' && upcomingInfo && (
              <div className="glass-card rounded-xl px-4 py-2.5 flex items-center gap-3">
                <div className="bg-f1-red px-2 py-1 rounded">
                  <span className="font-[Orbitron] text-sm font-black text-white">F1</span>
                </div>
                <div>
                  <h1 className="font-[Orbitron] text-sm font-bold text-white">{upcomingInfo.gpName}</h1>
                  <p className="text-[10px] text-f1-text-muted font-mono">{currentCircuit.name} · {upcomingInfo.year}</p>
                </div>
                <div className="flex items-center gap-1.5 bg-f1-cyan/10 border border-f1-cyan/30 px-2.5 py-1 rounded-full ml-1">
                  <div className="w-2 h-2 rounded-full bg-f1-cyan" />
                  <span className="text-[11px] font-bold text-f1-cyan font-mono tracking-wider">UPCOMING</span>
                </div>
                <button onClick={() => setShowVenueSelector(true)}
                  className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all border border-white/5 ml-2">
                  <MapPin className="w-3 h-3 text-f1-cyan"/>
                  <span className="text-[10px] font-mono text-f1-text-dim hover:text-white">CHANGE VENUE</span>
                </button>
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="glass-card rounded-xl px-3 py-2.5 flex items-center gap-1.5 shrink-0">
            {/* OpenF1 loading indicator */}
            {isLoadingF1 && (
              <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg mr-1">
                <Loader2 className="w-3 h-3 text-emerald-400 animate-spin"/>
                <span className="text-[9px] font-mono text-emerald-400">LOADING OPENF1…</span>
              </div>
            )}
            {openF1Data && !isLoadingF1 && (
              <div className="flex items-center gap-1 px-2 py-1 bg-emerald-500/10 border border-emerald-500/20 rounded-lg mr-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"/>
                <span className="text-[9px] font-mono text-emerald-400">OPENF1</span>
              </div>
            )}

            {raceStatus !== 'UPCOMING' && (
              <>
                <button onClick={() => setIsPaused(!isPaused)}
                  className={`p-2 rounded-lg transition-all ${isPaused?'bg-f1-green/20 text-f1-green':'bg-white/5 text-white hover:bg-white/10'}`}
                  title={isPaused?'Resume':'Pause'}>
                  {isPaused ? <Play className="w-4 h-4"/> : <Pause className="w-4 h-4"/>}
                </button>
                <button onClick={() => {
                  if (openF1Data) {
                    handleReplaySeek(Math.min(openF1Data.totalLaps, replayLap + 5));
                  } else if (simRef.current) {
                    for (let i=0;i<10;i++) simRef.current.tick();
                    const state = simRef.current.tick();
                    setDrivers(state.drivers); setSession(state.session); setRadio(state.radio);
                  }
                }}
                  className="p-2 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-all" title="Skip +5 laps">
                  <SkipForward className="w-4 h-4"/>
                </button>
              </>
            )}

            <button onClick={() => setShowSettings(true)} className="p-2 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-all" title="Settings">
              <Settings className="w-4 h-4"/>
            </button>
            <button onClick={() => setShowInfo(true)} className="p-2 rounded-lg bg-white/5 text-white hover:bg-white/10 transition-all" title="Help">
              <Info className="w-4 h-4"/>
            </button>

            {/* View switcher */}
            <div className="hidden md:flex items-center gap-1 ml-1 border-l border-white/10 pl-1">
              {[
                {view:'full' as DashboardView,icon:<Monitor className="w-3.5 h-3.5"/>,label:'Full'},
                {view:'leaderboard' as DashboardView,icon:<Maximize2 className="w-3.5 h-3.5"/>,label:'Board'},
                {view:'driver' as DashboardView,icon:<User className="w-3.5 h-3.5"/>,label:'Driver'},
                {view:'strategy' as DashboardView,icon:<BarChart3 className="w-3.5 h-3.5"/>,label:'Strat'},
              ].map(({view,icon,label}) => (
                <button key={view} onClick={() => setActiveView(view)}
                  className={`px-2 py-1.5 rounded text-[10px] font-mono flex items-center gap-1 transition-all ${activeView===view?'bg-f1-red/20 text-f1-red':'text-f1-text-muted hover:text-white'}`}>
                  {icon}<span className="hidden lg:inline">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ UPCOMING placeholder ═══ */}
        {raceStatus === 'UPCOMING' && upcomingInfo && (
          <div className="glass-card rounded-xl overflow-hidden" style={{height:'calc(100vh - 90px)'}}>
            <UpcomingRacePlaceholder
              gpName={upcomingInfo.gpName}
              date={upcomingInfo.date}
              circuit={currentCircuit}
              year={upcomingInfo.year}
              round={upcomingInfo.round}
            />
          </div>
        )}

        {/* ═══ Dashboard grid (COMPLETED or LIVE) ═══ */}
        {raceStatus !== 'UPCOMING' && session && (

          <>
            {/* ── Full View ── */}
            {activeView === 'full' && (
              <div className="grid grid-cols-12 gap-2 lg:gap-3" style={{height:gridHeight}}>
                <div className="col-span-12 lg:col-span-4 xl:col-span-3 overflow-hidden">
                  <Leaderboard drivers={activeDrivers} fastestLap={session.fastestLap} onSelectDriver={handleSelectDriver} selectedDriverId={selectedDriverId}/>
                </div>
                <div className="col-span-12 lg:col-span-5 xl:col-span-6 flex flex-col gap-2 lg:gap-3 overflow-hidden">
                  <div className="h-[50%] min-h-[250px]"><TrackMap {...trackMapProps}/></div>
                  <div className="flex-1 grid grid-cols-2 gap-2 lg:gap-3 min-h-0">
                    <div className="overflow-hidden"><GapChart drivers={activeDrivers}/></div>
                    <div className="overflow-hidden"><BattleIndicator drivers={activeDrivers}/></div>
                  </div>
                  <div className="h-[20%] grid grid-cols-2 gap-2 lg:gap-3 min-h-0">
                    <div className="overflow-hidden"><SpeedTrap drivers={activeDrivers}/></div>
                    <div className="overflow-hidden"><TyreStrategy drivers={activeDrivers}/></div>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-3 flex flex-col gap-2 lg:gap-3 overflow-hidden">
                  <div className="h-[45%] overflow-hidden"><DriverDetail driver={selectedDriver}/></div>
                  <div className="h-[25%] overflow-hidden"><WeatherPanel weather={session.weather}/></div>
                  <div className="flex-1 overflow-hidden min-h-0"><RadioFeed messages={radio}/></div>
                </div>
              </div>
            )}

            {activeView === 'leaderboard' && (
              <div className="grid grid-cols-12 gap-2 lg:gap-3" style={{height:gridHeight}}>
                <div className="col-span-12 lg:col-span-7 overflow-hidden">
                  <Leaderboard drivers={activeDrivers} fastestLap={session.fastestLap} onSelectDriver={handleSelectDriver} selectedDriverId={selectedDriverId}/>
                </div>
                <div className="col-span-12 lg:col-span-5 flex flex-col gap-2 lg:gap-3 overflow-hidden">
                  <div className="h-[55%]"><TrackMap {...trackMapProps}/></div>
                  <div className="flex-1 grid grid-cols-2 gap-2 lg:gap-3 min-h-0">
                    <GapChart drivers={activeDrivers}/>
                    <RadioFeed messages={radio}/>
                  </div>
                </div>
              </div>
            )}

            {activeView === 'driver' && (
              <div className="grid grid-cols-12 gap-2 lg:gap-3" style={{height:gridHeight}}>
                <div className="col-span-12 lg:col-span-3 overflow-hidden">
                  <Leaderboard drivers={activeDrivers} fastestLap={session.fastestLap} onSelectDriver={handleSelectDriver} selectedDriverId={selectedDriverId}/>
                </div>
                <div className="col-span-12 lg:col-span-5 overflow-hidden"><DriverDetail driver={selectedDriver}/></div>
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-2 lg:gap-3 overflow-hidden">
                  <div className="h-[50%]"><TrackMap {...trackMapProps}/></div>
                  <div className="flex-1 min-h-0"><RadioFeed messages={radio}/></div>
                </div>
              </div>
            )}

            {activeView === 'strategy' && (
              <div className="grid grid-cols-12 gap-2 lg:gap-3" style={{height:gridHeight}}>
                <div className="col-span-12 lg:col-span-3 overflow-hidden">
                  <Leaderboard drivers={activeDrivers} fastestLap={session.fastestLap} onSelectDriver={handleSelectDriver} selectedDriverId={selectedDriverId}/>
                </div>
                <div className="col-span-12 lg:col-span-5 flex flex-col gap-2 lg:gap-3 overflow-hidden">
                  <div className="h-[50%]"><TyreStrategy drivers={activeDrivers}/></div>
                  <div className="flex-1 grid grid-cols-2 gap-2 lg:gap-3 min-h-0">
                    <GapChart drivers={activeDrivers}/>
                    <BattleIndicator drivers={activeDrivers}/>
                  </div>
                </div>
                <div className="col-span-12 lg:col-span-4 flex flex-col gap-2 lg:gap-3 overflow-hidden">
                  <div className="h-[40%]"><WeatherPanel weather={session.weather}/></div>
                  <div className="flex-1 min-h-0"><RadioFeed messages={radio}/></div>
                </div>
              </div>
            )}

            {/* ══ Replay Timeline (VIDEO SYNC) ══ */}
            {showTimeline && (
              <ReplayTimeline
                totalLaps={totalLaps}
                currentLap={replayLap}
                onSeek={handleReplaySeek}
                avgLapTimeS={avgLapTimeS}
                isLoading={isLoadingF1}
                dataSource={openF1Data ? 'openf1' : 'simulation'}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default App;
