import { drivers, Driver, teams } from './teams';
import { getPointOnCircuit, TrackPoint } from './tracks';
import { CircuitLayout, HistoricalResult } from './circuits';

export type TyreCompound = 'SOFT' | 'MEDIUM' | 'HARD' | 'INTER' | 'WET';
export type RaceFlag = 'GREEN' | 'YELLOW' | 'RED' | 'SAFETY_CAR' | 'VSC' | 'CHEQUERED';
export type DRS = 'ENABLED' | 'DISABLED' | 'DETECTION';
export type SimMode = 'LIVE' | 'HISTORICAL';

export interface TyreInfo {
  compound: TyreCompound;
  age: number;
  wear: number;
  temperature: number;
}

export interface CarTelemetry {
  speed: number;
  rpm: number;
  gear: number;
  throttle: number;
  brake: number;
  drs: DRS;
  ersDeployment: number;
  fuelRemaining: number;
  batteryLevel: number;
}

export interface DriverRaceData {
  driver: Driver;
  position: number;
  lapNumber: number;
  lastLapTime: string;
  bestLapTime: string;
  sector1: string;
  sector2: string;
  sector3: string;
  gapToLeader: string;
  gapToAhead: string;
  pitStops: number;
  tyre: TyreInfo;
  telemetry: CarTelemetry;
  trackProgress: number;
  trackPosition: TrackPoint;
  status: 'RACING' | 'PIT' | 'OUT' | 'DNF';
  positionChange: number;
}

export interface WeatherData {
  airTemp: number;
  trackTemp: number;
  humidity: number;
  windSpeed: number;
  windDirection: string;
  rainfall: number;
  condition: 'CLEAR' | 'CLOUDY' | 'LIGHT_RAIN' | 'HEAVY_RAIN' | 'OVERCAST';
  rainChance: number;
}

export interface RadioMessage {
  id: string;
  driverShortName: string;
  teamColor: string;
  message: string;
  timestamp: number;
  type: 'DRIVER' | 'ENGINEER' | 'RACE_CONTROL';
}

export interface RaceSession {
  name: string;
  circuitName: string;
  country: string;
  countryCode: string;
  type: 'RACE' | 'QUALIFYING' | 'PRACTICE';
  mode: SimMode;
  totalLaps: number;
  currentLap: number;
  elapsedTime: string;
  remainingTime: string;
  flag: RaceFlag;
  weather: WeatherData;
  fastestLap: { driver: string; time: string };
  year: number;
}

const tyreCompounds: TyreCompound[] = ['SOFT', 'MEDIUM', 'HARD'];
const tyreColors: Record<TyreCompound, string> = {
  SOFT: '#FF3333',
  MEDIUM: '#FFD700',
  HARD: '#FFFFFF',
  INTER: '#43B02A',
  WET: '#0080FF',
};

export function getTyreColor(compound: TyreCompound): string {
  return tyreColors[compound];
}

function formatLapTime(ms: number): string {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const millis = Math.floor(ms % 1000);
  return `${minutes}:${seconds.toString().padStart(2, '0')}.${millis.toString().padStart(3, '0')}`;
}

function formatGap(ms: number): string {
  if (ms === 0) return 'LEADER';
  if (ms < 1000) return `+0.${Math.floor(ms).toString().padStart(3, '0')}`;
  const seconds = (ms / 1000).toFixed(3);
  return `+${seconds}`;
}

function formatInterval(ms: number): string {
  if (ms === 0) return '—';
  if (ms < 1000) return `+0.${Math.floor(ms).toString().padStart(3, '0')}`;
  const seconds = (ms / 1000).toFixed(3);
  return `+${seconds}`;
}

function randomSectorTime(base: number): string {
  const sec = base + Math.random() * 5;
  return sec.toFixed(3);
}

const radioMessages: Array<{ template: string; type: 'DRIVER' | 'ENGINEER' }> = [
  { template: "Box box, box this lap", type: 'ENGINEER' },
  { template: "Copy, coming in", type: 'DRIVER' },
  { template: "These tyres are gone, I'm sliding everywhere", type: 'DRIVER' },
  { template: "Great pace, you're P{pos} gaining on {rival}", type: 'ENGINEER' },
  { template: "Mate the car feels incredible today!", type: 'DRIVER' },
  { template: "DRS enabled, push now", type: 'ENGINEER' },
  { template: "Watch your fuel, we need to save 0.3 per lap", type: 'ENGINEER' },
  { template: "Come on, let's go! Push push push!", type: 'DRIVER' },
  { template: "There's something loose in the cockpit", type: 'DRIVER' },
  { template: "Rain expected in 5 minutes, standby", type: 'ENGINEER' },
  { template: "We're looking at inters for the next stop", type: 'ENGINEER' },
  { template: "Blue flags! Blue flags! He's not moving!", type: 'DRIVER' },
  { template: "Copy, we'll talk to race control", type: 'ENGINEER' },
  { template: "Unbelievable defending, that was too aggressive", type: 'DRIVER' },
  { template: "Understood, stay focused, long race ahead", type: 'ENGINEER' },
  { template: "The brakes are overheating, I need to manage", type: 'DRIVER' },
  { template: "Power unit temps are high, lift and coast turn 12", type: 'ENGINEER' },
  { template: "Get in there! Fastest lap of the race!", type: 'ENGINEER' },
  { template: "Penalty investigation noted for track limits", type: 'ENGINEER' },
  { template: "How's the gap behind?", type: 'DRIVER' },
  { template: "Gap is 1.2, he's closing slightly", type: 'ENGINEER' },
  { template: "Let's turn this engine up, full beans!", type: 'DRIVER' },
  { template: "Multi 21, {rival} is faster, let him through", type: 'ENGINEER' },
  { template: "No! Tell him to catch me if he can!", type: 'DRIVER' },
  { template: "Front left locking up into the chicane", type: 'DRIVER' },
  { template: "Increase brake bias to 58, copy?", type: 'ENGINEER' },
  { template: "FOR WHAT?!", type: 'DRIVER' },
  { template: "OK so car {rival} has a 5-second penalty", type: 'ENGINEER' },
  { template: "Is that Glock?! Is that Glock?!", type: 'DRIVER' },
  { template: "Smooth operator, keep this pace, podium is ours", type: 'ENGINEER' },
];

const raceControlMessages = [
  "TRACK LIMITS WARNING — CAR {num}",
  "DRS ENABLED",
  "YELLOW FLAG SECTOR 2",
  "GREEN FLAG ALL SECTORS",
  "5 SECOND TIME PENALTY — CAR {num}",
  "INCIDENT UNDER INVESTIGATION — CAR {num1} AND CAR {num2}",
  "SAFETY CAR DEPLOYED",
  "SAFETY CAR IN THIS LAP",
  "VSC ENDING",
  "BLACK AND WHITE FLAG — CAR {num}",
  "NO FURTHER ACTION — INCIDENT CAR {num1} AND CAR {num2}",
  "PIT LANE ENTRY CLOSED",
  "BLUE FLAG — CAR {num}",
];

export interface SimConfig {
  circuit: CircuitLayout;
  mode: SimMode;
  year: number;
  gpName: string;
  historicalResult?: HistoricalResult;
}

export class RaceSimulation {
  private driverData: DriverRaceData[] = [];
  private session: RaceSession;
  private radioLog: RadioMessage[] = [];
  private tickCount = 0;
  private baseGaps: number[] = [];
  private speedVariations: number[] = [];
  private circuit: CircuitLayout;
  public readonly simMode: SimMode;
  private sectorBase: number;

  constructor(config: SimConfig) {
    this.circuit = config.circuit;
    this.simMode = config.mode;
    this.sectorBase = config.circuit.baseLapTimeMs / 3000;
    this.session = this.initSession(config);
    this.driverData = this.initDrivers(config);
    this.initializeGaps();
  }

  private initSession(config: SimConfig): RaceSession {
    const w = config.circuit.typicalWeather;
    return {
      name: config.gpName,
      circuitName: config.circuit.name,
      country: config.circuit.country,
      countryCode: config.circuit.countryCode,
      type: 'RACE',
      mode: config.mode,
      totalLaps: config.circuit.laps,
      currentLap: config.mode === 'HISTORICAL' ? 1 : Math.floor(Math.random() * 20) + 10,
      elapsedTime: '0:00:00',
      remainingTime: '',
      flag: 'GREEN',
      year: config.year,
      weather: {
        airTemp: w.airTemp + (Math.random() - 0.5) * 4,
        trackTemp: w.trackTemp + (Math.random() - 0.5) * 6,
        humidity: w.humidity + (Math.random() - 0.5) * 10,
        windSpeed: 5 + Math.random() * 15,
        windDirection: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
        rainfall: 0,
        condition: w.condition as WeatherData['condition'],
        rainChance: 10 + Math.random() * 30,
      },
      fastestLap: { driver: 'VER', time: formatLapTime(config.circuit.baseLapTimeMs) },
    };
  }

  private initDrivers(config: SimConfig): DriverRaceData[] {
    // For historical mode, use historical finishing order
    if (config.mode === 'HISTORICAL' && config.historicalResult) {
      return this.initFromHistorical(config.historicalResult);
    }
    return this.initLiveDrivers();
  }

  private initFromHistorical(result: HistoricalResult): DriverRaceData[] {
    // Map historical results to driver data, matching by short name
    const data: DriverRaceData[] = [];
    for (const hr of result.results) {
      const driver = drivers.find(d => d.shortName === hr.driverShort);
      if (!driver) continue;
      const compound = tyreCompounds[Math.floor(Math.random() * 3)];
      const progress = Math.random();
      data.push({
        driver,
        position: hr.position,
        lapNumber: 1,
        lastLapTime: formatLapTime(this.circuit.baseLapTimeMs + (Math.random() - 0.5) * 3000),
        bestLapTime: formatLapTime(this.circuit.baseLapTimeMs - 500 + Math.random() * 1000),
        sector1: randomSectorTime(this.sectorBase),
        sector2: randomSectorTime(this.sectorBase),
        sector3: randomSectorTime(this.sectorBase),
        gapToLeader: hr.position === 1 ? 'LEADER' : hr.time,
        gapToAhead: hr.position === 1 ? '—' : hr.time,
        pitStops: Math.floor(Math.random() * 3),
        tyre: { compound, age: 1, wear: 5, temperature: 90 },
        telemetry: this.randomTelemetry(),
        trackProgress: progress,
        trackPosition: getPointOnCircuit(this.circuit, progress),
        status: hr.status.startsWith('DNF') ? 'DNF' : 'RACING',
        positionChange: 0,
      });
    }
    // Fill remaining drivers if historical has fewer than 20
    const usedIds = new Set(data.map(d => d.driver.id));
    let pos = data.length + 1;
    for (const driver of drivers) {
      if (usedIds.has(driver.id)) continue;
      if (data.length >= 20) break;
      const progress = Math.random();
      data.push({
        driver,
        position: pos++,
        lapNumber: 1,
        lastLapTime: formatLapTime(this.circuit.baseLapTimeMs + 3000 + Math.random() * 2000),
        bestLapTime: formatLapTime(this.circuit.baseLapTimeMs + 2000 + Math.random() * 1500),
        sector1: randomSectorTime(this.sectorBase),
        sector2: randomSectorTime(this.sectorBase),
        sector3: randomSectorTime(this.sectorBase),
        gapToLeader: formatGap((pos - 1) * 3000 + Math.random() * 2000),
        gapToAhead: formatInterval(2000 + Math.random() * 2000),
        pitStops: Math.floor(Math.random() * 2),
        tyre: { compound: 'MEDIUM', age: 1, wear: 5, temperature: 90 },
        telemetry: this.randomTelemetry(),
        trackProgress: progress,
        trackPosition: getPointOnCircuit(this.circuit, progress),
        status: 'RACING',
        positionChange: 0,
      });
    }
    return data;
  }

  private initLiveDrivers(): DriverRaceData[] {
    const shuffled = [...drivers].sort(() => Math.random() - 0.5);
    const topDriverIds = [1, 3, 5, 4, 6, 7, 8, 9];
    const sortedDrivers: Driver[] = [];
    const remaining: Driver[] = [];
    for (const d of shuffled) {
      if (topDriverIds.includes(d.id)) sortedDrivers.push(d);
      else remaining.push(d);
    }
    sortedDrivers.sort((a, b) => topDriverIds.indexOf(a.id) - topDriverIds.indexOf(b.id));
    for (let i = 0; i < sortedDrivers.length; i++) {
      if (Math.random() > 0.6 && i < sortedDrivers.length - 1) {
        [sortedDrivers[i], sortedDrivers[i + 1]] = [sortedDrivers[i + 1], sortedDrivers[i]];
      }
    }
    const allDrivers = [...sortedDrivers, ...remaining];

    return allDrivers.map((driver, index) => {
      const compound = tyreCompounds[Math.floor(Math.random() * 3)];
      const progress = Math.random();
      return {
        driver,
        position: index + 1,
        lapNumber: this.session.currentLap - Math.floor(Math.random() * 2),
        lastLapTime: formatLapTime(this.circuit.baseLapTimeMs + Math.random() * 3000 + index * 100),
        bestLapTime: formatLapTime(this.circuit.baseLapTimeMs - 500 + Math.random() * 2000 + index * 80),
        sector1: randomSectorTime(this.sectorBase),
        sector2: randomSectorTime(this.sectorBase),
        sector3: randomSectorTime(this.sectorBase),
        gapToLeader: index === 0 ? 'LEADER' : formatGap(index * (800 + Math.random() * 2000)),
        gapToAhead: index === 0 ? '—' : formatInterval(500 + Math.random() * 2500),
        pitStops: Math.floor(Math.random() * 3),
        tyre: {
          compound,
          age: Math.floor(Math.random() * 25) + 1,
          wear: Math.min(95, Math.random() * 70 + 10),
          temperature: 85 + Math.random() * 25,
        },
        telemetry: this.randomTelemetry(),
        trackProgress: progress,
        trackPosition: getPointOnCircuit(this.circuit, progress),
        status: 'RACING' as const,
        positionChange: Math.floor(Math.random() * 5) - 2,
      };
    });
  }

  private randomTelemetry(): CarTelemetry {
    return {
      speed: 200 + Math.random() * 120,
      rpm: 8000 + Math.random() * 4000,
      gear: Math.floor(Math.random() * 7) + 1,
      throttle: Math.random() * 100,
      brake: Math.random() * 30,
      drs: Math.random() > 0.7 ? 'ENABLED' : 'DISABLED',
      ersDeployment: Math.random() * 100,
      fuelRemaining: 30 + Math.random() * 50,
      batteryLevel: 20 + Math.random() * 80,
    };
  }

  private initializeGaps(): void {
    this.baseGaps = this.driverData.map((_, i) => i * (1000 + Math.random() * 2000));
    this.speedVariations = this.driverData.map(() => 0.95 + Math.random() * 0.1);
  }

  public tick(): { drivers: DriverRaceData[]; session: RaceSession; radio: RadioMessage[] } {
    this.tickCount++;
    const circuit = this.circuit;

    // Update track positions
    this.driverData.forEach((d, i) => {
      if (d.status === 'DNF') return;
      const baseSpeed = 0.003 + (0.0005 * (20 - i) / 20);
      const variation = this.speedVariations[i] + (Math.random() - 0.5) * 0.01;
      this.speedVariations[i] = Math.max(0.9, Math.min(1.1, variation));
      d.trackProgress += baseSpeed * this.speedVariations[i];
      if (d.trackProgress >= 1) {
        d.trackProgress -= 1;
        d.lapNumber = Math.min(d.lapNumber + 1, this.session.totalLaps);
        const baseLapMs = circuit.baseLapTimeMs + i * 100;
        const v2 = (Math.random() - 0.5) * 2000;
        d.lastLapTime = formatLapTime(baseLapMs + v2);
        if (baseLapMs + v2 < parseTime(d.bestLapTime)) {
          d.bestLapTime = d.lastLapTime;
        }
        d.sector1 = randomSectorTime(this.sectorBase);
        d.sector2 = randomSectorTime(this.sectorBase);
        d.sector3 = randomSectorTime(this.sectorBase);
        d.tyre.age++;
        d.tyre.wear = Math.min(98, d.tyre.wear + 0.5 + Math.random() * 1);
      }

      d.trackPosition = getPointOnCircuit(circuit, d.trackProgress);

      const trackPhase = Math.sin(d.trackProgress * Math.PI * circuit.corners * 0.5);
      d.telemetry.speed = Math.max(80, Math.min(340, 220 + trackPhase * 100 + (Math.random() - 0.5) * 20));
      d.telemetry.rpm = 8000 + (d.telemetry.speed / 340) * 4000 + (Math.random() - 0.5) * 500;
      d.telemetry.gear = Math.max(1, Math.min(8, Math.ceil(d.telemetry.speed / 45)));
      d.telemetry.throttle = trackPhase > 0 ? 80 + Math.random() * 20 : 20 + Math.random() * 30;
      d.telemetry.brake = trackPhase < -0.3 ? 50 + Math.random() * 50 : Math.random() * 10;
      d.telemetry.drs = d.telemetry.speed > 280 && Math.random() > 0.5 ? 'ENABLED' : 'DISABLED';
      d.telemetry.ersDeployment = Math.max(0, Math.min(100, d.telemetry.ersDeployment + (Math.random() - 0.5) * 10));
      d.telemetry.batteryLevel = Math.max(0, Math.min(100, d.telemetry.batteryLevel + (Math.random() - 0.5) * 5));
      d.telemetry.fuelRemaining = Math.max(0, d.telemetry.fuelRemaining - 0.005);
      d.tyre.temperature = 85 + Math.random() * 25 + (d.telemetry.brake > 30 ? 10 : 0);
    });

    // Position swaps
    if (this.tickCount % 50 === 0) {
      const swapIdx = Math.floor(Math.random() * (this.driverData.length - 1));
      if (Math.random() > 0.6 && this.driverData[swapIdx].status === 'RACING' && this.driverData[swapIdx + 1]?.status === 'RACING') {
        const temp = this.driverData[swapIdx].position;
        this.driverData[swapIdx].position = this.driverData[swapIdx + 1].position;
        this.driverData[swapIdx + 1].position = temp;
        this.driverData[swapIdx].positionChange++;
        this.driverData[swapIdx + 1].positionChange--;
        this.driverData.sort((a, b) => a.position - b.position);
      }
    }

    // Gaps
    this.driverData.forEach((d, i) => {
      if (i === 0) { d.gapToLeader = 'LEADER'; d.gapToAhead = '—'; }
      else {
        const gap = this.baseGaps[i] + (Math.random() - 0.5) * 200;
        this.baseGaps[i] = Math.max(200, gap);
        d.gapToLeader = formatGap(this.baseGaps[i]);
        d.gapToAhead = formatInterval(this.baseGaps[i] - this.baseGaps[i - 1]);
      }
    });

    // Session update
    if (this.tickCount % 100 === 0) {
      this.session.currentLap = Math.min(this.session.totalLaps, this.session.currentLap + 1);
    }
    const elapsed = this.tickCount * 0.5;
    const eH = Math.floor(elapsed / 3600);
    const eM = Math.floor((elapsed % 3600) / 60);
    const eS = Math.floor(elapsed % 60);
    this.session.elapsedTime = `${eH}:${eM.toString().padStart(2, '0')}:${eS.toString().padStart(2, '0')}`;

    // Weather
    this.session.weather.airTemp += (Math.random() - 0.5) * 0.1;
    this.session.weather.trackTemp += (Math.random() - 0.5) * 0.2;
    this.session.weather.windSpeed = Math.max(0, this.session.weather.windSpeed + (Math.random() - 0.5) * 0.5);
    this.session.weather.humidity = Math.max(30, Math.min(95, this.session.weather.humidity + (Math.random() - 0.5) * 1));
    this.session.weather.rainChance = Math.max(0, Math.min(100, this.session.weather.rainChance + (Math.random() - 0.5) * 2));

    // Flags
    if (this.tickCount % 200 === 0 && Math.random() > 0.7) {
      const flags: RaceFlag[] = ['GREEN', 'YELLOW', 'SAFETY_CAR', 'VSC'];
      const weights = [0.6, 0.2, 0.1, 0.1];
      const r = Math.random();
      let cum = 0;
      for (let i = 0; i < flags.length; i++) {
        cum += weights[i];
        if (r < cum) { this.session.flag = flags[i]; break; }
      }
    }
    if (this.session.flag !== 'GREEN' && this.tickCount % 80 === 0) {
      this.session.flag = 'GREEN';
    }

    // Radio
    if (this.tickCount % 30 === 0 && Math.random() > 0.3) {
      const driverIdx = Math.floor(Math.random() * this.driverData.length);
      const driverD = this.driverData[driverIdx];
      const team = teams[driverD.driver.teamId];
      if (Math.random() > 0.15) {
        const msg = radioMessages[Math.floor(Math.random() * radioMessages.length)];
        const rivalIdx = Math.max(0, driverIdx + (Math.random() > 0.5 ? -1 : 1));
        const rival = this.driverData[Math.min(rivalIdx, this.driverData.length - 1)];
        this.radioLog.unshift({
          id: `radio-${Date.now()}-${Math.random()}`,
          driverShortName: driverD.driver.shortName,
          teamColor: team.color,
          message: msg.template.replace('{pos}', String(driverD.position)).replace('{rival}', rival.driver.shortName),
          timestamp: Date.now(),
          type: msg.type,
        });
      } else {
        const rcMsg = raceControlMessages[Math.floor(Math.random() * raceControlMessages.length)];
        const d1 = this.driverData[Math.floor(Math.random() * this.driverData.length)];
        const d2 = this.driverData[Math.floor(Math.random() * this.driverData.length)];
        this.radioLog.unshift({
          id: `rc-${Date.now()}-${Math.random()}`,
          driverShortName: 'FIA',
          teamColor: '#FFFFFF',
          message: rcMsg.replace('{num}', String(d1.driver.number)).replace('{num1}', String(d1.driver.number)).replace('{num2}', String(d2.driver.number)),
          timestamp: Date.now(),
          type: 'RACE_CONTROL',
        });
      }
      this.radioLog = this.radioLog.slice(0, 50);
    }

    // Fastest lap
    if (this.tickCount % 60 === 0) {
      const fastest = this.driverData.reduce((prev, curr) =>
        parseTime(curr.bestLapTime) < parseTime(prev.bestLapTime) ? curr : prev
      );
      this.session.fastestLap = { driver: fastest.driver.shortName, time: fastest.bestLapTime };
    }

    return {
      drivers: [...this.driverData],
      session: { ...this.session },
      radio: [...this.radioLog],
    };
  }

  public getState() {
    return {
      drivers: [...this.driverData],
      session: { ...this.session },
      radio: [...this.radioLog],
    };
  }
}

function parseTime(timeStr: string): number {
  const parts = timeStr.split(':');
  if (parts.length === 2) {
    const min = parseInt(parts[0]);
    const secMs = parseFloat(parts[1]);
    return min * 60000 + secMs * 1000;
  }
  return 999999;
}
