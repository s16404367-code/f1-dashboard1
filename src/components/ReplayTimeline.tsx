import React, { useRef, useCallback, useEffect, useState } from 'react';
import { Film, ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface ReplayTimelineProps {
  totalLaps:     number;
  currentLap:    number;
  onSeek:        (lap: number) => void;
  avgLapTimeS?:  number;   // used to compute minutes; defaults to 90s
  isLoading?:    boolean;
  dataSource?:   'openf1' | 'simulation';
  /** Lap numbers that had notable race events (SC, VSC, Red Flag) */
  eventLaps?:    Array<{ lap: number; type: 'SC' | 'VSC' | 'RED' | 'PIT_WAVE'; color: string }>;
}

function fmtTime(totalS: number): string {
  const m = Math.floor(totalS / 60);
  const s = totalS % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const ReplayTimeline: React.FC<ReplayTimelineProps> = ({
  totalLaps,
  currentLap,
  onSeek,
  avgLapTimeS = 90,
  isLoading,
  dataSource = 'simulation',
  eventLaps = [],
}) => {
  const trackRef  = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const [hoveredLap, setHoveredLap] = useState<number | null>(null);

  const totalRaceS = totalLaps * avgLapTimeS;
  const progress   = totalLaps > 0 ? Math.max(0, Math.min(1, (currentLap - 1) / (totalLaps - 1 || 1))) : 0;
  const currentS   = Math.round((currentLap - 1) * avgLapTimeS);

  // ─── drag logic ───
  const lapFromX = useCallback((clientX: number): number => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || totalLaps === 0) return 1;
    const raw = (clientX - rect.left) / rect.width;
    const clamped = Math.max(0, Math.min(1, raw));
    return Math.max(1, Math.min(totalLaps, Math.round(clamped * (totalLaps - 1)) + 1));
  }, [totalLaps]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    isDragging.current = true;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    onSeek(lapFromX(e.clientX));
  }, [lapFromX, onSeek]);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const lap = lapFromX(e.clientX);
    setHoveredLap(lap);
    if (isDragging.current) onSeek(lap);
  }, [lapFromX, onSeek]);

  const handlePointerUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const handlePointerLeave = useCallback(() => {
    isDragging.current = false;
    setHoveredLap(null);
  }, []);

  // Keyboard nudge
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft')  onSeek(Math.max(1, currentLap - 1));
      if (e.key === 'ArrowRight') onSeek(Math.min(totalLaps, currentLap + 1));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentLap, totalLaps, onSeek]);

  // Build time tick marks (every ~10 min)
  const tickLaps: number[] = [];
  const tickInterval = Math.max(1, Math.round(600 / avgLapTimeS)); // laps per 10 min
  for (let l = tickInterval; l < totalLaps; l += tickInterval) tickLaps.push(l);

  const hoveredS = hoveredLap != null ? Math.round((hoveredLap - 1) * avgLapTimeS) : null;

  return (
    <div className="glass-card rounded-xl px-4 py-3 select-none">
      {/* ── Header row ── */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-2 bg-f1-red/15 border border-f1-red/30 px-2.5 py-1 rounded-full">
          <Film className="w-3 h-3 text-f1-red" />
          <span className="text-[10px] font-bold font-[Orbitron] text-f1-red tracking-widest">
            VIDEO SYNC
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-f1-red animate-pulse" />
        </div>

        <span className="text-[10px] font-mono text-white/40">
          Drag the line to match your video position
        </span>

        {dataSource === 'openf1' && (
          <div className="ml-auto flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-[9px] font-mono text-emerald-400 font-bold">REAL DATA · OPENF1</span>
          </div>
        )}
        {dataSource === 'simulation' && (
          <div className="ml-auto flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="text-[9px] font-mono text-amber-400 font-bold">SIMULATED DATA</span>
          </div>
        )}

        {/* Current position display */}
        <div className="flex items-center gap-2 ml-2">
          <Clock className="w-3 h-3 text-white/40" />
          <span className="text-xs font-mono font-bold text-white">
            {fmtTime(currentS)}
          </span>
          <span className="text-[10px] font-mono text-white/40">
            LAP {currentLap}/{totalLaps}
          </span>
        </div>
      </div>

      {/* ── Track area ── */}
      <div className="relative">
        {/* Hover tooltip */}
        {hoveredLap != null && hoveredLap !== currentLap && (
          <div
            className="absolute -top-7 transform -translate-x-1/2 bg-[#1a1a1a] border border-white/15 rounded px-2 py-0.5 text-[10px] font-mono text-white z-20 pointer-events-none whitespace-nowrap"
            style={{ left: `${((hoveredLap - 1) / Math.max(1, totalLaps - 1)) * 100}%` }}
          >
            L{hoveredLap} · {hoveredS != null ? fmtTime(hoveredS) : ''}
          </div>
        )}

        {/* Rail */}
        <div
          ref={trackRef}
          className="relative h-8 cursor-pointer group"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
        >
          {/* Background */}
          <div className="absolute inset-y-[12px] inset-x-0 rounded-full bg-white/[0.06]" />

          {/* Completed portion */}
          <div
            className="absolute inset-y-[12px] left-0 rounded-full bg-f1-red/40 transition-all duration-100"
            style={{ width: `${progress * 100}%` }}
          />

          {/* Event markers */}
          {eventLaps.map(ev => (
            <div
              key={`${ev.lap}-${ev.type}`}
              className="absolute top-[8px] w-1 h-4 rounded-sm opacity-70"
              style={{
                left:            `${((ev.lap - 1) / Math.max(1, totalLaps - 1)) * 100}%`,
                backgroundColor: ev.color,
                transform:       'translateX(-50%)',
              }}
              title={`Lap ${ev.lap}: ${ev.type}`}
            />
          ))}

          {/* Tick marks (time labels every ~10 min) */}
          {tickLaps.map(tl => (
            <div
              key={tl}
              className="absolute top-[4px] flex flex-col items-center pointer-events-none"
              style={{ left: `${((tl - 1) / Math.max(1, totalLaps - 1)) * 100}%`, transform: 'translateX(-50%)' }}
            >
              <div className="w-px h-2 bg-white/20" />
            </div>
          ))}

          {/* Current position — the RED LINE */}
          <div
            className="absolute top-0 bottom-0 flex items-center pointer-events-none z-10"
            style={{ left: `${progress * 100}%`, transform: 'translateX(-50%)' }}
          >
            {/* Vertical line */}
            <div className="w-[2px] h-full bg-f1-red shadow-[0_0_6px_rgba(232,0,45,0.8)]" />
            {/* Handle knob */}
            <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 border-f1-red bg-[#0a0a0a] shadow-[0_0_10px_rgba(232,0,45,0.6)] flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-f1-red" />
            </div>
          </div>

          {/* Hover ghost line */}
          {hoveredLap != null && hoveredLap !== currentLap && (
            <div
              className="absolute top-0 bottom-0 w-px bg-white/25 pointer-events-none z-5"
              style={{ left: `${((hoveredLap - 1) / Math.max(1, totalLaps - 1)) * 100}%` }}
            />
          )}
        </div>

        {/* ── Time labels ── */}
        <div className="relative h-4 mt-0.5">
          <span className="absolute left-0 text-[9px] font-mono text-white/30">0:00</span>
          {tickLaps.map(tl => (
            <span
              key={tl}
              className="absolute text-[9px] font-mono text-white/30 -translate-x-1/2"
              style={{ left: `${((tl - 1) / Math.max(1, totalLaps - 1)) * 100}%` }}
            >
              {fmtTime(Math.round((tl - 1) * avgLapTimeS))}
            </span>
          ))}
          <span className="absolute right-0 text-[9px] font-mono text-white/30">{fmtTime(totalRaceS)}</span>
        </div>
      </div>

      {/* ── Nudge buttons ── */}
      <div className="flex items-center justify-between mt-2">
        <button
          onClick={() => onSeek(Math.max(1, currentLap - 5))}
          className="flex items-center gap-1 px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] font-mono text-white/50 hover:text-white transition-all"
        >
          <ChevronLeft className="w-3 h-3" />
          −5 laps
        </button>

        <div className="flex gap-1">
          {[1, 5, 10, 20].map(n => (
            <button
              key={n}
              onClick={() => onSeek(Math.max(1, Math.min(totalLaps, Math.round(totalLaps * n / 100))))}
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-[9px] font-mono text-white/40 hover:text-white transition-all"
            >
              {n}%
            </button>
          ))}
          {[25, 50, 75].map(n => (
            <button
              key={n}
              onClick={() => onSeek(Math.max(1, Math.min(totalLaps, Math.round(totalLaps * n / 100))))}
              className="px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-[9px] font-mono text-white/40 hover:text-white transition-all"
            >
              {n}%
            </button>
          ))}
        </div>

        <button
          onClick={() => onSeek(Math.min(totalLaps, currentLap + 5))}
          className="flex items-center gap-1 px-2 py-1 rounded bg-white/5 hover:bg-white/10 text-[10px] font-mono text-white/50 hover:text-white transition-all"
        >
          +5 laps
          <ChevronRight className="w-3 h-3" />
        </button>
      </div>

      {isLoading && (
        <div className="mt-2 flex items-center gap-2 text-[10px] font-mono text-f1-cyan/70">
          <div className="w-1.5 h-1.5 rounded-full bg-f1-cyan animate-ping" />
          Fetching race data from OpenF1…
        </div>
      )}
    </div>
  );
};
