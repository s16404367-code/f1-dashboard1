/**
 * OpenF1 API service layer
 * Public API: https://api.openf1.org/v1
 * No auth required, CORS enabled.
 */

const BASE = 'https://api.openf1.org/v1';

// ─── Circuit ID → OpenF1 circuit_short_name mapping ───
export const CIRCUIT_TO_OPENF1: Record<string, string> = {
  melbourne:   'Melbourne',
  shanghai:    'Shanghai',
  suzuka:      'Suzuka',
  bahrain:     'Sakhir',
  jeddah:      'Jeddah',
  miami:       'Miami',
  imola:       'Imola',
  monaco:      'Monaco',
  barcelona:   'Barcelona',
  montreal:    'Montreal',
  spielberg:   'Spielberg',
  silverstone: 'Silverstone',
  spa:         'Spa-Francorchamps',
  hungaroring: 'Budapest',
  zandvoort:   'Zandvoort',
  monza:       'Monza',
  baku:        'Baku',
  singapore:   'Singapore',
  cota:        'Austin',
  mexico:      'Mexico City',
  interlagos:  'Interlagos',
  lasvegas:    'Las Vegas',
  losail:      'Lusail',
  abudhabi:    'Yas Marina',
};

// ─── OpenF1 raw response types ───
export interface OF1Session {
  session_key:        number;
  session_name:       string;
  session_type:       string;
  year:               number;
  circuit_short_name: string;
  country_name:       string;
  date_start:         string;
  date_end:           string;
  meeting_name:       string;
}

export interface OF1Driver {
  driver_number: number;
  broadcast_name: string;
  full_name: string;
  name_acronym: string;
  team_name: string;
  team_colour: string;   // hex without #, e.g. "3671C6"
  country_code?: string;
  session_key: number;
}

export interface OF1Lap {
  session_key:        number;
  driver_number:      number;
  lap_number:         number;
  lap_duration:       number | null;   // seconds
  duration_sector_1:  number | null;
  duration_sector_2:  number | null;
  duration_sector_3:  number | null;
  is_pit_out_lap:     boolean;
  date_start:         string;
}

export interface OF1Stint {
  session_key:         number;
  driver_number:       number;
  stint_number:        number;
  lap_start:           number;
  lap_end:             number;
  compound:            string;   // SOFT | MEDIUM | HARD | INTERMEDIATE | WET
  tyre_age_at_start:   number;
}

export interface OF1Weather {
  session_key:      number;
  date:             string;
  air_temperature:  number;
  track_temperature:number;
  humidity:         number;
  wind_speed:       number;
  rainfall:         number;
}

export interface OF1RaceControl {
  session_key:    number;
  date:           string;
  category:       string;
  flag:           string | null;
  message:        string;
  driver_number?: number;
}

// ─── Processed structures for the dashboard ───
export interface OF1LapStanding {
  driverNumber:        number;
  driverShort:         string;
  teamName:            string;
  teamColor:           string;         // e.g. "#3671C6"
  position:            number;
  lastLapTimeMs:       number | null;
  bestLapTimeMs:       number | null;
  gapToLeaderMs:       number;         // 0 for leader
  pitStops:            number;
  compound:            string;         // SOFT|MEDIUM|HARD|INTER|WET
  tyreAge:             number;
  isRetired:           boolean;
}

export interface OF1RaceFrame {
  lap:        number;
  standings:  OF1LapStanding[];
  flag:       string;                 // GREEN|YELLOW|RED|SAFETY_CAR|VSC|CHEQUERED
  elapsedS:   number;                 // approx elapsed race seconds at this lap
}

export interface OF1RaceData {
  sessionKey:    number;
  year:          number;
  circuitName:   string;
  totalLaps:     number;
  startDateISO:  string;
  frames:        OF1RaceFrame[];      // index 0 = lap 1
  drivers:       OF1Driver[];
  raceControl:   OF1RaceControl[];
  weather:       OF1Weather[];
  source:        'openf1';
}

// ─── HTTP helper ───
async function get<T>(path: string, timeoutMs = 12000): Promise<T[]> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const r = await fetch(`${BASE}${path}`, {
      signal:  controller.signal,
      headers: { Accept: 'application/json' },
    });
    clearTimeout(timer);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    return (await r.json()) as T[];
  } catch (e) {
    clearTimeout(timer);
    console.warn('[OpenF1]', path, e);
    return [];
  }
}

// ─── Individual endpoint fetchers ───
export async function getSession(year: number, circuitId: string): Promise<OF1Session | null> {
  const name = CIRCUIT_TO_OPENF1[circuitId];
  if (!name) return null;
  const enc = encodeURIComponent(name);
  const rows = await get<OF1Session>(
    `/sessions?session_type=Race&year=${year}&circuit_short_name=${enc}`
  );
  return rows[0] ?? null;
}

async function getDrivers(sk: number): Promise<OF1Driver[]> {
  return get<OF1Driver>(`/drivers?session_key=${sk}`);
}

async function getLaps(sk: number): Promise<OF1Lap[]> {
  return get<OF1Lap>(`/laps?session_key=${sk}`);
}

async function getStints(sk: number): Promise<OF1Stint[]> {
  return get<OF1Stint>(`/stints?session_key=${sk}`);
}

async function getWeather(sk: number): Promise<OF1Weather[]> {
  return get<OF1Weather>(`/weather?session_key=${sk}`);
}

async function getRaceControl(sk: number): Promise<OF1RaceControl[]> {
  return get<OF1RaceControl>(`/race_control?session_key=${sk}`);
}

// ─── Frame builder ───
function buildFrames(
  totalLaps: number,
  laps:     OF1Lap[],
  stints:   OF1Stint[],
  drivers:  OF1Driver[],
  raceCtrl: OF1RaceControl[],
): OF1RaceFrame[] {
  // Index: driver_number → laps (sorted by lap_number)
  const lapMap = new Map<number, OF1Lap[]>();
  for (const l of laps) {
    if (!lapMap.has(l.driver_number)) lapMap.set(l.driver_number, []);
    lapMap.get(l.driver_number)!.push(l);
  }
  for (const arr of lapMap.values()) arr.sort((a, b) => a.lap_number - b.lap_number);

  // Index: driver_number → stints (sorted by stint_number)
  const stintMap = new Map<number, OF1Stint[]>();
  for (const s of stints) {
    if (!stintMap.has(s.driver_number)) stintMap.set(s.driver_number, []);
    stintMap.get(s.driver_number)!.push(s);
  }
  for (const arr of stintMap.values()) arr.sort((a, b) => a.stint_number - b.stint_number);

  // Race control: map approx lap number from date  (simplified: just track flags)
  const rcEvents = raceCtrl.filter(r => r.flag);

  const frames: OF1RaceFrame[] = [];

  for (let lap = 1; lap <= totalLaps; lap++) {
    // Find current flag for this lap (simple approximation: take last flag before or at this lap %)
    let flag = 'GREEN';
    for (const rc of rcEvents) {
      // Use flags that have been set; last one wins
      if (rc.flag) flag = rc.flag;
      // Reset to GREEN after a few laps
    }
    // Reset to CHEQUERED at last lap
    if (lap === totalLaps) flag = 'CHEQUERED';

    // Build standings for this lap
    const raw: Array<{ dNum: number; cumMs: number; lapMs: number | null; bestMs: number | null; pits: number; compound: string; tyreAge: number; retired: boolean }> = [];

    for (const drv of drivers) {
      const dLaps = lapMap.get(drv.driver_number) ?? [];
      const dStints = stintMap.get(drv.driver_number) ?? [];

      // Cumulative race time up to this lap
      let cumMs = 0;
      let lastLapMs: number | null = null;
      let bestMs: number | null = null;
      let pits = 0;

      for (const dl of dLaps) {
        if (dl.lap_number > lap) break;
        if (dl.lap_duration != null) {
          cumMs += dl.lap_duration * 1000;
          if (dl.lap_number === lap) lastLapMs = dl.lap_duration * 1000;
          if (!dl.is_pit_out_lap) {
            if (bestMs == null || dl.lap_duration * 1000 < bestMs) {
              bestMs = dl.lap_duration * 1000;
            }
          }
          if (dl.is_pit_out_lap && dl.lap_number <= lap) pits++;
        }
      }

      // Tyre info: find stint covering this lap
      const stint = dStints.find(s => s.lap_start <= lap && (s.lap_end === undefined || s.lap_end >= lap))
                 ?? dStints[dStints.length - 1];
      const compound = stint
        ? (stint.compound === 'INTERMEDIATE' ? 'INTER' : stint.compound)
        : 'MEDIUM';
      const tyreAge = stint ? Math.max(0, lap - stint.lap_start + (stint.tyre_age_at_start ?? 0)) : 0;

      // Retired: driver has no lap data past halfway but others do
      const retired = dLaps.length > 0 && dLaps[dLaps.length - 1].lap_number < lap - 1;

      raw.push({ dNum: drv.driver_number, cumMs: cumMs || 9999999, lapMs: lastLapMs, bestMs, pits, compound, tyreAge, retired });
    }

    // Sort by cumulative time to get positions
    raw.sort((a, b) => a.cumMs - b.cumMs);
    const leaderCum = raw[0]?.cumMs ?? 0;

    const standings: OF1LapStanding[] = raw.map((r, i) => {
      const drv = drivers.find(d => d.driver_number === r.dNum)!;
      return {
        driverNumber:   r.dNum,
        driverShort:    drv?.name_acronym ?? `#${r.dNum}`,
        teamName:       drv?.team_name ?? '',
        teamColor:      `#${drv?.team_colour ?? '888888'}`,
        position:       i + 1,
        lastLapTimeMs:  r.lapMs,
        bestLapTimeMs:  r.bestMs,
        gapToLeaderMs:  i === 0 ? 0 : r.cumMs - leaderCum,
        pitStops:       r.pits,
        compound:       r.compound,
        tyreAge:        r.tyreAge,
        isRetired:      r.retired,
      };
    });

    // Elapsed seconds estimate (average lap time × lap number for leader)
    const avgLapMs = leaderCum / lap;
    const elapsedS = Math.round((avgLapMs * lap) / 1000);

    frames.push({ lap, standings, flag, elapsedS });
  }

  return frames;
}

// ─── Main export ───
/**
 * Fetch all race data for a completed race from OpenF1.
 * Returns null if API is unavailable or data missing.
 */
export async function fetchOpenF1Race(year: number, circuitId: string): Promise<OF1RaceData | null> {
  try {
    const session = await getSession(year, circuitId);
    if (!session) {
      console.log(`[OpenF1] No session found for ${circuitId} ${year}`);
      return null;
    }
    const sk = session.session_key;

    // Parallel fetch
    const [drivers, laps, stints, weather, raceCtrl] = await Promise.all([
      getDrivers(sk),
      getLaps(sk),
      getStints(sk),
      getWeather(sk),
      getRaceControl(sk),
    ]);

    if (drivers.length === 0 || laps.length === 0) {
      console.log(`[OpenF1] Insufficient data for ${circuitId} ${year}`);
      return null;
    }

    const totalLaps = Math.max(...laps.map(l => l.lap_number));
    if (totalLaps < 1) return null;

    const frames = buildFrames(totalLaps, laps, stints, drivers, raceCtrl);

    return {
      sessionKey:   sk,
      year,
      circuitName:  session.circuit_short_name,
      totalLaps,
      startDateISO: session.date_start,
      frames,
      drivers,
      raceControl:  raceCtrl,
      weather,
      source:       'openf1',
    };
  } catch (err) {
    console.error('[OpenF1] fetchOpenF1Race error:', err);
    return null;
  }
}

/**
 * For a live race: get the latest session key and the most recent
 * position data. Returns null if no live session found.
 */
export async function fetchLiveSessionKey(year: number, circuitId: string): Promise<number | null> {
  const session = await getSession(year, circuitId);
  return session?.session_key ?? null;
}
