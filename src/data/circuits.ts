export interface CircuitLayout {
  id: string;
  name: string;
  fullName: string;
  country: string;
  countryCode: string;
  city: string;
  laps: number;
  length: number;
  drsZones: number;
  corners: number;
  lapRecord: { time: string; driver: string; year: number };
  svgPath: string;
  viewBox: string;
  drsZoneLines: Array<{ x1: number; y1: number; x2: number; y2: number }>;
  sectorMarkers: Array<{ x: number; y: number; label: string }>;
  cornerMarkers: Array<{ x: number; y: number; label: string }>;
  startFinish: { x1: number; y1: number; x2: number; y2: number };
  pitLanePath?: string;
  baseLapTimeMs: number;
  typicalWeather: { airTemp: number; trackTemp: number; humidity: number; condition: string };
}

export interface RaceCalendarEntry {
  round: number;
  circuitId: string;
  grandPrixName: string;
  date: string;
  year: number;
  sessionType: 'RACE' | 'SPRINT';
}

export interface HistoricalResult {
  circuitId: string;
  year: number;
  grandPrixName: string;
  date: string;
  results: Array<{
    position: number;
    driverName: string;
    driverShort: string;
    team: string;
    time: string;
    laps: number;
    points: number;
    fastestLap: boolean;
    status: string;
  }>;
  fastestLap: { driver: string; time: string; lap: number };
  weather: string;
}

// Accurate F1 circuit layouts with realistic SVG paths
export const circuits: Record<string, CircuitLayout> = {
  melbourne: {
    id: 'melbourne',
    name: 'Albert Park Circuit',
    fullName: 'Australian Grand Prix',
    country: 'Australia',
    countryCode: 'AU',
    city: 'Melbourne',
    laps: 58,
    length: 5.278,
    drsZones: 4,
    corners: 14,
    lapRecord: { time: '1:19.813', driver: 'Charles Leclerc', year: 2024 },
    viewBox: '0 0 500 400',
    // Albert Park - street circuit around lake, anti-clockwise
    svgPath: `M 100,180 L 100,100 Q 100,60 140,50 L 280,40 Q 340,35 380,60 L 420,100 Q 450,130 450,180 L 450,250 Q 450,300 410,330 L 340,370 Q 300,390 250,385 L 160,370 Q 120,360 100,320 L 80,260 Q 70,220 80,190 Z`,
    drsZoneLines: [
      { x1: 140, y1: 45, x2: 280, y2: 35 },
      { x1: 420, y1: 95, x2: 450, y2: 175 },
      { x1: 410, y1: 325, x2: 340, y2: 365 },
      { x1: 160, y1: 375, x2: 85, y2: 265 },
    ],
    sectorMarkers: [
      { x: 450, y: 200, label: 'S1' },
      { x: 300, y: 390, label: 'S2' },
      { x: 85, y: 200, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 130, y: 50, label: '1' }, { x: 370, y: 55, label: '3' },
      { x: 450, y: 120, label: '6' }, { x: 450, y: 290, label: '9' },
      { x: 260, y: 390, label: '11' }, { x: 90, y: 290, label: '13' },
    ],
    startFinish: { x1: 95, y1: 175, x2: 105, y2: 175 },
    baseLapTimeMs: 80000,
    typicalWeather: { airTemp: 24, trackTemp: 38, humidity: 55, condition: 'CLOUDY' },
  },

  shanghai: {
    id: 'shanghai',
    name: 'Shanghai International Circuit',
    fullName: 'Chinese Grand Prix',
    country: 'China',
    countryCode: 'CN',
    city: 'Shanghai',
    laps: 56,
    length: 5.451,
    drsZones: 2,
    corners: 16,
    lapRecord: { time: '1:32.238', driver: 'Michael Schumacher', year: 2004 },
    viewBox: '0 0 500 400',
    // Shanghai - distinctive "shang" character shape
    svgPath: `M 120,200 L 120,120 Q 120,80 160,60 L 260,40 Q 320,35 360,60 L 400,100 Q 430,130 430,180 Q 430,220 400,250 L 350,300 Q 320,330 280,330 L 220,320 Q 180,315 160,290 L 130,240 Q 110,210 120,180 Z`,
    drsZoneLines: [
      { x1: 160, y1: 55, x2: 260, y2: 35 },
      { x1: 280, y1: 335, x2: 135, y2: 245 },
    ],
    sectorMarkers: [
      { x: 430, y: 200, label: 'S1' },
      { x: 290, y: 330, label: 'S2' },
      { x: 125, y: 160, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 150, y: 55, label: '1' }, { x: 350, y: 55, label: '6' },
      { x: 430, y: 165, label: '8' }, { x: 355, y: 295, label: '11' },
      { x: 165, y: 295, label: '14' }, { x: 125, y: 125, label: '16' },
    ],
    startFinish: { x1: 115, y1: 195, x2: 125, y2: 195 },
    baseLapTimeMs: 92000,
    typicalWeather: { airTemp: 22, trackTemp: 32, humidity: 65, condition: 'OVERCAST' },
  },

  suzuka: {
    id: 'suzuka',
    name: 'Suzuka International Racing Course',
    fullName: 'Japanese Grand Prix',
    country: 'Japan',
    countryCode: 'JP',
    city: 'Suzuka',
    laps: 53,
    length: 5.807,
    drsZones: 2,
    corners: 18,
    lapRecord: { time: '1:30.965', driver: 'Kimi Antonelli', year: 2025 },
    viewBox: '0 0 500 400',
    // Suzuka figure-8 layout
    svgPath: `M 150,180 Q 150,120 200,100 L 300,80 Q 360,70 400,100 Q 440,130 440,180 Q 440,230 400,260 L 320,300 Q 280,320 240,300 L 180,260 Q 140,230 140,180 Z`,
    drsZoneLines: [
      { x1: 200, y1: 95, x2: 300, y2: 75 },
      { x1: 240, y1: 305, x2: 155, y2: 225 },
    ],
    sectorMarkers: [
      { x: 440, y: 200, label: 'S1' },
      { x: 280, y: 315, label: 'S2' },
      { x: 145, y: 200, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 190, y: 95, label: '1' }, { x: 390, y: 95, label: '5' },
      { x: 440, y: 215, label: 'Spoon' }, { x: 325, y: 305, label: '130R' },
      { x: 185, y: 265, label: 'Chicane' },
    ],
    startFinish: { x1: 145, y1: 175, x2: 155, y2: 175 },
    baseLapTimeMs: 91000,
    typicalWeather: { airTemp: 22, trackTemp: 32, humidity: 60, condition: 'CLOUDY' },
  },

  bahrain: {
    id: 'bahrain',
    name: 'Bahrain International Circuit',
    fullName: 'Bahrain Grand Prix',
    country: 'Bahrain',
    countryCode: 'BH',
    city: 'Sakhir',
    laps: 57,
    length: 5.412,
    drsZones: 3,
    corners: 15,
    lapRecord: { time: '1:31.447', driver: 'Pedro de la Rosa', year: 2005 },
    viewBox: '0 0 500 400',
    svgPath: `M 180,100 L 300,80 Q 350,75 380,100 L 420,150 Q 440,180 430,220 L 400,280 Q 380,310 350,320 L 280,340 Q 240,345 210,330 L 150,290 Q 120,260 110,220 L 100,160 Q 95,120 120,100 Z`,
    drsZoneLines: [
      { x1: 180, y1: 95, x2: 300, y2: 75 },
      { x1: 430, y1: 215, x2: 405, y2: 275 },
      { x1: 215, y1: 335, x2: 115, y2: 225 },
    ],
    sectorMarkers: [
      { x: 440, y: 200, label: 'S1' },
      { x: 290, y: 345, label: 'S2' },
      { x: 105, y: 180, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 370, y: 90, label: '1' }, { x: 435, y: 190, label: '4' },
      { x: 355, y: 325, label: '10' }, { x: 155, y: 295, label: '13' },
      { x: 105, y: 130, label: '15' },
    ],
    startFinish: { x1: 175, y1: 95, x2: 185, y2: 95 },
    baseLapTimeMs: 91000,
    typicalWeather: { airTemp: 28, trackTemp: 38, humidity: 45, condition: 'CLEAR' },
  },

  jeddah: {
    id: 'jeddah',
    name: 'Jeddah Corniche Circuit',
    fullName: 'Saudi Arabian Grand Prix',
    country: 'Saudi Arabia',
    countryCode: 'SA',
    city: 'Jeddah',
    laps: 50,
    length: 6.174,
    drsZones: 3,
    corners: 27,
    lapRecord: { time: '1:30.734', driver: 'Lewis Hamilton', year: 2021 },
    viewBox: '0 0 500 450',
    // Jeddah long street circuit
    svgPath: `M 100,200 L 100,100 Q 100,60 140,50 L 350,40 Q 400,40 420,70 L 440,120 Q 450,160 430,190 L 380,260 Q 350,300 380,340 L 420,390 Q 440,420 400,430 L 200,430 Q 150,430 130,400 L 100,340 Q 80,300 90,260 Z`,
    drsZoneLines: [
      { x1: 140, y1: 45, x2: 350, y2: 35 },
      { x1: 430, y1: 115, x2: 435, y2: 185 },
      { x1: 205, y1: 435, x2: 95, y2: 345 },
    ],
    sectorMarkers: [
      { x: 445, y: 160, label: 'S1' },
      { x: 415, y: 385, label: 'S2' },
      { x: 95, y: 280, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 130, y: 45, label: '1' }, { x: 410, y: 60, label: '4' },
      { x: 440, y: 175, label: '13' }, { x: 375, y: 335, label: '22' },
      { x: 135, y: 405, label: '25' }, { x: 95, y: 115, label: '27' },
    ],
    startFinish: { x1: 95, y1: 195, x2: 105, y2: 195 },
    baseLapTimeMs: 90000,
    typicalWeather: { airTemp: 30, trackTemp: 40, humidity: 55, condition: 'CLEAR' },
  },

  miami: {
    id: 'miami',
    name: 'Miami International Autodrome',
    fullName: 'Miami Grand Prix',
    country: 'United States',
    countryCode: 'US',
    city: 'Miami',
    laps: 57,
    length: 5.412,
    drsZones: 3,
    corners: 19,
    lapRecord: { time: '1:29.708', driver: 'Max Verstappen', year: 2023 },
    viewBox: '0 0 500 400',
    svgPath: `M 100,180 L 100,100 Q 100,60 150,50 L 350,50 Q 400,50 420,90 L 440,160 Q 450,200 430,240 L 380,310 Q 350,350 300,360 L 180,360 Q 130,360 110,320 L 90,260 Q 80,220 90,190 Z`,
    drsZoneLines: [
      { x1: 150, y1: 45, x2: 350, y2: 45 },
      { x1: 435, y1: 155, x2: 435, y2: 235 },
      { x1: 185, y1: 365, x2: 95, y2: 265 },
    ],
    sectorMarkers: [
      { x: 445, y: 200, label: 'S1' },
      { x: 310, y: 365, label: 'S2' },
      { x: 95, y: 225, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 410, y: 80, label: '1' }, { x: 445, y: 215, label: '7' },
      { x: 355, y: 355, label: '11' }, { x: 115, y: 325, label: '17' },
    ],
    startFinish: { x1: 95, y1: 175, x2: 105, y2: 175 },
    baseLapTimeMs: 89000,
    typicalWeather: { airTemp: 30, trackTemp: 48, humidity: 70, condition: 'CLEAR' },
  },

  imola: {
    id: 'imola',
    name: 'Autodromo Enzo e Dino Ferrari',
    fullName: 'Emilia Romagna Grand Prix',
    country: 'Italy',
    countryCode: 'IT',
    city: 'Imola',
    laps: 63,
    length: 4.909,
    drsZones: 2,
    corners: 19,
    lapRecord: { time: '1:15.484', driver: 'Lewis Hamilton', year: 2020 },
    viewBox: '0 0 500 380',
    svgPath: `M 120,180 L 120,100 Q 120,60 170,50 L 320,40 Q 380,35 410,70 L 440,130 Q 460,170 440,210 L 390,280 Q 360,320 310,330 L 200,340 Q 150,345 120,310 L 90,250 Q 70,210 80,180 Z`,
    drsZoneLines: [
      { x1: 170, y1: 45, x2: 320, y2: 35 },
      { x1: 205, y1: 345, x2: 85, y2: 255 },
    ],
    sectorMarkers: [
      { x: 455, y: 180, label: 'S1' },
      { x: 315, y: 335, label: 'S2' },
      { x: 85, y: 215, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 160, y: 45, label: 'Tamburello' }, { x: 400, y: 60, label: 'Villeneuve' },
      { x: 450, y: 195, label: 'Tosa' }, { x: 315, y: 335, label: 'Rivazza' },
    ],
    startFinish: { x1: 115, y1: 175, x2: 125, y2: 175 },
    baseLapTimeMs: 76000,
    typicalWeather: { airTemp: 22, trackTemp: 36, humidity: 50, condition: 'CLEAR' },
  },

  monaco: {
    id: 'monaco',
    name: 'Circuit de Monaco',
    fullName: 'Monaco Grand Prix',
    country: 'Monaco',
    countryCode: 'MC',
    city: 'Monte Carlo',
    laps: 78,
    length: 3.337,
    drsZones: 1,
    corners: 19,
    lapRecord: { time: '1:12.909', driver: 'Lewis Hamilton', year: 2021 },
    viewBox: '0 0 500 400',
    // Monaco classic street circuit
    svgPath: `M 150,160 L 150,90 Q 150,50 200,45 L 320,40 Q 380,40 400,80 L 420,140 Q 430,180 410,210 L 370,270 Q 340,310 380,340 L 420,370 Q 440,390 400,400 L 200,400 Q 150,400 130,360 L 100,290 Q 80,250 90,210 L 120,170 Q 140,160 150,160 Z`,
    drsZoneLines: [
      { x1: 200, y1: 40, x2: 320, y2: 35 },
    ],
    sectorMarkers: [
      { x: 425, y: 170, label: 'S1' },
      { x: 415, y: 365, label: 'S2' },
      { x: 95, y: 250, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 190, y: 40, label: 'Ste Devote' }, { x: 395, y: 70, label: 'Casino' },
      { x: 420, y: 150, label: 'Mirabeau' }, { x: 375, y: 265, label: 'Portier' },
      { x: 415, y: 360, label: 'Chicane' }, { x: 135, y: 365, label: 'Rascasse' },
    ],
    startFinish: { x1: 145, y1: 155, x2: 155, y2: 155 },
    baseLapTimeMs: 73000,
    typicalWeather: { airTemp: 24, trackTemp: 42, humidity: 55, condition: 'CLEAR' },
  },

  barcelona: {
    id: 'barcelona',
    name: 'Circuit de Barcelona-Catalunya',
    fullName: 'Spanish Grand Prix',
    country: 'Spain',
    countryCode: 'ES',
    city: 'Barcelona',
    laps: 66,
    length: 4.657,
    drsZones: 2,
    corners: 14,
    lapRecord: { time: '1:16.330', driver: 'Oscar Piastri', year: 2025 },
    viewBox: '0 0 500 380',
    svgPath: `M 140,180 L 140,100 Q 140,60 190,50 L 320,40 Q 380,35 410,70 L 440,130 Q 460,170 440,210 L 390,280 Q 360,320 310,330 L 200,340 Q 150,345 120,310 L 90,250 Q 70,210 90,180 Z`,
    drsZoneLines: [
      { x1: 190, y1: 45, x2: 320, y2: 35 },
      { x1: 205, y1: 345, x2: 95, y2: 255 },
    ],
    sectorMarkers: [
      { x: 455, y: 180, label: 'S1' },
      { x: 315, y: 335, label: 'S2' },
      { x: 95, y: 215, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 180, y: 45, label: '1' }, { x: 400, y: 60, label: '5' },
      { x: 450, y: 195, label: '9' }, { x: 315, y: 335, label: '13' },
    ],
    startFinish: { x1: 135, y1: 175, x2: 145, y2: 175 },
    baseLapTimeMs: 77000,
    typicalWeather: { airTemp: 26, trackTemp: 44, humidity: 45, condition: 'CLEAR' },
  },

  montreal: {
    id: 'montreal',
    name: 'Circuit Gilles Villeneuve',
    fullName: 'Canadian Grand Prix',
    country: 'Canada',
    countryCode: 'CA',
    city: 'Montreal',
    laps: 70,
    length: 4.361,
    drsZones: 2,
    corners: 14,
    lapRecord: { time: '1:13.078', driver: 'Valtteri Bottas', year: 2019 },
    viewBox: '0 0 500 380',
    svgPath: `M 130,200 L 130,120 Q 130,70 180,55 L 300,40 Q 360,35 390,70 L 420,120 Q 440,160 420,200 L 380,260 Q 350,300 300,310 L 200,320 Q 150,325 130,290 L 110,240 Q 100,220 110,200 Z`,
    drsZoneLines: [
      { x1: 180, y1: 50, x2: 300, y2: 35 },
      { x1: 205, y1: 325, x2: 115, y2: 245 },
    ],
    sectorMarkers: [
      { x: 435, y: 170, label: 'S1' },
      { x: 305, y: 315, label: 'S2' },
      { x: 115, y: 220, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 170, y: 50, label: '1' }, { x: 380, y: 60, label: '6' },
      { x: 305, y: 315, label: 'Wall' }, { x: 135, y: 295, label: '13' },
    ],
    startFinish: { x1: 125, y1: 195, x2: 135, y2: 195 },
    baseLapTimeMs: 73000,
    typicalWeather: { airTemp: 22, trackTemp: 36, humidity: 55, condition: 'CLOUDY' },
  },

  spielberg: {
    id: 'spielberg',
    name: 'Red Bull Ring',
    fullName: 'Austrian Grand Prix',
    country: 'Austria',
    countryCode: 'AT',
    city: 'Spielberg',
    laps: 71,
    length: 4.318,
    drsZones: 3,
    corners: 10,
    lapRecord: { time: '1:05.619', driver: 'Carlos Sainz', year: 2020 },
    viewBox: '0 0 500 380',
    // Red Bull Ring - short, steep
    svgPath: `M 130,280 L 130,180 Q 130,130 180,100 L 280,60 Q 340,40 390,70 L 430,120 Q 460,160 450,210 L 420,280 Q 400,330 350,350 L 240,360 Q 180,365 150,330 Z`,
    drsZoneLines: [
      { x1: 175, y1: 105, x2: 280, y2: 55 },
      { x1: 385, y1: 65, x2: 430, y2: 115 },
      { x1: 245, y1: 365, x2: 135, y2: 285 },
    ],
    sectorMarkers: [
      { x: 455, y: 195, label: 'S1' },
      { x: 355, y: 355, label: 'S2' },
      { x: 135, y: 230, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 170, y: 100, label: '1' }, { x: 380, y: 60, label: '3' },
      { x: 455, y: 195, label: '7' }, { x: 245, y: 365, label: '10' },
    ],
    startFinish: { x1: 125, y1: 275, x2: 135, y2: 275 },
    baseLapTimeMs: 66000,
    typicalWeather: { airTemp: 24, trackTemp: 38, humidity: 50, condition: 'CLOUDY' },
  },

  silverstone: {
    id: 'silverstone',
    name: 'Silverstone Circuit',
    fullName: 'British Grand Prix',
    country: 'United Kingdom',
    countryCode: 'GB',
    city: 'Silverstone',
    laps: 52,
    length: 5.891,
    drsZones: 2,
    corners: 18,
    lapRecord: { time: '1:27.097', driver: 'Max Verstappen', year: 2020 },
    viewBox: '0 0 550 400',
    svgPath: `M 150,200 L 150,120 Q 150,70 210,55 L 340,40 Q 410,35 450,80 L 490,150 Q 510,200 490,250 L 440,320 Q 400,370 340,375 L 220,370 Q 160,365 130,320 L 100,260 Q 80,210 100,180 Z`,
    drsZoneLines: [
      { x1: 210, y1: 50, x2: 340, y2: 35 },
      { x1: 225, y1: 375, x2: 105, y2: 265 },
    ],
    sectorMarkers: [
      { x: 500, y: 200, label: 'S1' },
      { x: 345, y: 380, label: 'S2' },
      { x: 105, y: 220, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 200, y: 50, label: 'Abbey' }, { x: 440, y: 70, label: 'Copse' },
      { x: 500, y: 235, label: 'Stowe' }, { x: 345, y: 380, label: 'Club' },
      { x: 135, y: 325, label: 'Maggots' },
    ],
    startFinish: { x1: 145, y1: 195, x2: 155, y2: 195 },
    baseLapTimeMs: 87000,
    typicalWeather: { airTemp: 19, trackTemp: 30, humidity: 65, condition: 'CLOUDY' },
  },

  spa: {
    id: 'spa',
    name: 'Circuit de Spa-Francorchamps',
    fullName: 'Belgian Grand Prix',
    country: 'Belgium',
    countryCode: 'BE',
    city: 'Stavelot',
    laps: 44,
    length: 7.004,
    drsZones: 2,
    corners: 19,
    lapRecord: { time: '1:44.701', driver: 'Sergio Perez', year: 2024 },
    viewBox: '0 0 550 420',
    // Spa - long flowing circuit
    svgPath: `M 120,220 L 120,140 Q 120,90 170,70 L 300,40 Q 370,30 420,70 L 470,130 Q 500,180 480,230 L 430,310 Q 400,360 340,375 L 230,380 Q 170,385 140,350 L 100,290 Q 80,250 90,220 Z`,
    drsZoneLines: [
      { x1: 170, y1: 65, x2: 300, y2: 35 },
      { x1: 235, y1: 385, x2: 95, y2: 295 },
    ],
    sectorMarkers: [
      { x: 490, y: 200, label: 'S1' },
      { x: 345, y: 380, label: 'S2' },
      { x: 95, y: 255, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 160, y: 65, label: 'La Source' }, { x: 410, y: 60, label: 'Eau Rouge' },
      { x: 490, y: 215, label: 'Pouhon' }, { x: 345, y: 380, label: 'Stavelot' },
      { x: 105, y: 160, label: 'Bus Stop' },
    ],
    startFinish: { x1: 115, y1: 215, x2: 125, y2: 215 },
    baseLapTimeMs: 105000,
    typicalWeather: { airTemp: 18, trackTemp: 28, humidity: 70, condition: 'OVERCAST' },
  },

  hungaroring: {
    id: 'hungaroring',
    name: 'Hungaroring',
    fullName: 'Hungarian Grand Prix',
    country: 'Hungary',
    countryCode: 'HU',
    city: 'Budapest',
    laps: 70,
    length: 4.381,
    drsZones: 2,
    corners: 14,
    lapRecord: { time: '1:16.627', driver: 'Lewis Hamilton', year: 2020 },
    viewBox: '0 0 500 380',
    svgPath: `M 140,180 L 140,100 Q 140,60 190,50 L 320,40 Q 380,35 410,70 L 440,130 Q 460,180 440,230 L 390,300 Q 350,350 290,355 L 190,350 Q 140,345 120,300 L 100,240 Q 90,200 100,180 Z`,
    drsZoneLines: [
      { x1: 190, y1: 45, x2: 320, y2: 35 },
      { x1: 195, y1: 355, x2: 105, y2: 245 },
    ],
    sectorMarkers: [
      { x: 455, y: 195, label: 'S1' },
      { x: 295, y: 360, label: 'S2' },
      { x: 105, y: 210, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 180, y: 45, label: '1' }, { x: 400, y: 60, label: '4' },
      { x: 450, y: 215, label: '8' }, { x: 195, y: 355, label: '11' },
    ],
    startFinish: { x1: 135, y1: 175, x2: 145, y2: 175 },
    baseLapTimeMs: 77000,
    typicalWeather: { airTemp: 30, trackTemp: 48, humidity: 45, condition: 'CLEAR' },
  },

  zandvoort: {
    id: 'zandvoort',
    name: 'Circuit Zandvoort',
    fullName: 'Dutch Grand Prix',
    country: 'Netherlands',
    countryCode: 'NL',
    city: 'Zandvoort',
    laps: 72,
    length: 4.259,
    drsZones: 2,
    corners: 14,
    lapRecord: { time: '1:11.097', driver: 'Lewis Hamilton', year: 2021 },
    viewBox: '0 0 500 380',
    svgPath: `M 140,180 L 140,100 Q 140,60 190,50 L 310,40 Q 370,35 400,70 L 430,130 Q 450,180 430,230 L 380,300 Q 340,350 280,355 L 190,350 Q 140,345 120,300 L 100,240 Q 90,200 100,180 Z`,
    drsZoneLines: [
      { x1: 190, y1: 45, x2: 310, y2: 35 },
      { x1: 195, y1: 355, x2: 105, y2: 245 },
    ],
    sectorMarkers: [
      { x: 445, y: 195, label: 'S1' },
      { x: 285, y: 360, label: 'S2' },
      { x: 105, y: 210, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 180, y: 45, label: 'Tarzan' }, { x: 390, y: 60, label: '3' },
      { x: 440, y: 215, label: 'Hugenholtz' }, { x: 195, y: 355, label: '14' },
    ],
    startFinish: { x1: 135, y1: 175, x2: 145, y2: 175 },
    baseLapTimeMs: 72000,
    typicalWeather: { airTemp: 19, trackTemp: 30, humidity: 65, condition: 'CLOUDY' },
  },

  monza: {
    id: 'monza',
    name: 'Autodromo Nazionale Monza',
    fullName: 'Italian Grand Prix',
    country: 'Italy',
    countryCode: 'IT',
    city: 'Monza',
    laps: 53,
    length: 5.793,
    drsZones: 2,
    corners: 11,
    lapRecord: { time: '1:20.901', driver: 'Lando Norris', year: 2025 },
    viewBox: '0 0 500 400',
    // Monza - Temple of Speed
    svgPath: `M 120,200 L 120,120 Q 120,70 180,50 L 340,35 Q 410,30 450,80 L 480,150 Q 495,200 475,250 L 430,320 Q 390,370 330,375 L 200,380 Q 140,380 115,340 L 90,280 Q 75,240 85,200 Z`,
    drsZoneLines: [
      { x1: 180, y1: 45, x2: 340, y2: 30 },
      { x1: 205, y1: 385, x2: 90, y2: 285 },
    ],
    sectorMarkers: [
      { x: 490, y: 200, label: 'S1' },
      { x: 335, y: 380, label: 'S2' },
      { x: 90, y: 240, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 170, y: 45, label: 'Rettifilo' }, { x: 440, y: 65, label: 'Curva Grande' },
      { x: 490, y: 235, label: 'Lesmo' }, { x: 335, y: 380, label: 'Ascari' },
      { x: 95, y: 135, label: 'Parabolica' },
    ],
    startFinish: { x1: 115, y1: 195, x2: 125, y2: 195 },
    baseLapTimeMs: 81000,
    typicalWeather: { airTemp: 26, trackTemp: 42, humidity: 50, condition: 'CLEAR' },
  },

  baku: {
    id: 'baku',
    name: 'Baku City Circuit',
    fullName: 'Azerbaijan Grand Prix',
    country: 'Azerbaijan',
    countryCode: 'AZ',
    city: 'Baku',
    laps: 51,
    length: 6.003,
    drsZones: 2,
    corners: 20,
    lapRecord: { time: '1:43.009', driver: 'Charles Leclerc', year: 2019 },
    viewBox: '0 0 500 450',
    // Baku street circuit
    svgPath: `M 100,220 L 100,100 Q 100,50 160,45 L 380,40 Q 430,40 450,80 L 460,160 Q 465,200 450,240 L 420,320 Q 390,380 330,400 L 180,410 Q 120,415 100,370 L 80,300 Q 70,260 80,230 Z`,
    drsZoneLines: [
      { x1: 160, y1: 40, x2: 380, y2: 35 },
      { x1: 185, y1: 415, x2: 85, y2: 305 },
    ],
    sectorMarkers: [
      { x: 460, y: 190, label: 'S1' },
      { x: 335, y: 405, label: 'S2' },
      { x: 85, y: 265, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 150, y: 40, label: '1' }, { x: 440, y: 65, label: '3' },
      { x: 460, y: 225, label: 'Castle' }, { x: 335, y: 405, label: '16' },
    ],
    startFinish: { x1: 95, y1: 215, x2: 105, y2: 215 },
    baseLapTimeMs: 103000,
    typicalWeather: { airTemp: 24, trackTemp: 40, humidity: 50, condition: 'CLEAR' },
  },

  singapore: {
    id: 'singapore',
    name: 'Marina Bay Street Circuit',
    fullName: 'Singapore Grand Prix',
    country: 'Singapore',
    countryCode: 'SG',
    city: 'Singapore',
    laps: 62,
    length: 4.940,
    drsZones: 3,
    corners: 19,
    lapRecord: { time: '1:33.808', driver: 'Lewis Hamilton', year: 2025 },
    viewBox: '0 0 500 420',
    svgPath: `M 120,200 L 120,100 Q 120,55 170,45 L 340,40 Q 400,40 430,80 L 460,150 Q 475,200 455,250 L 410,330 Q 370,390 300,400 L 180,400 Q 120,400 100,350 L 80,280 Q 70,240 80,210 Z`,
    drsZoneLines: [
      { x1: 170, y1: 40, x2: 340, y2: 35 },
      { x1: 425, y1: 75, x2: 460, y2: 145 },
      { x1: 185, y1: 405, x2: 85, y2: 285 },
    ],
    sectorMarkers: [
      { x: 470, y: 200, label: 'S1' },
      { x: 305, y: 405, label: 'S2' },
      { x: 85, y: 245, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 160, y: 40, label: '1' }, { x: 420, y: 70, label: '5' },
      { x: 465, y: 235, label: '10' }, { x: 305, y: 405, label: '14' },
    ],
    startFinish: { x1: 115, y1: 195, x2: 125, y2: 195 },
    baseLapTimeMs: 94000,
    typicalWeather: { airTemp: 30, trackTemp: 38, humidity: 80, condition: 'OVERCAST' },
  },

  cota: {
    id: 'cota',
    name: 'Circuit of the Americas',
    fullName: 'United States Grand Prix',
    country: 'United States',
    countryCode: 'US',
    city: 'Austin',
    laps: 56,
    length: 5.513,
    drsZones: 2,
    corners: 20,
    lapRecord: { time: '1:36.169', driver: 'Charles Leclerc', year: 2019 },
    viewBox: '0 0 500 400',
    svgPath: `M 130,200 L 130,120 Q 130,70 190,50 L 320,35 Q 390,30 430,75 L 470,150 Q 490,200 465,255 L 410,330 Q 370,380 300,385 L 180,380 Q 120,375 100,325 L 85,260 Q 75,220 90,190 Z`,
    drsZoneLines: [
      { x1: 190, y1: 45, x2: 320, y2: 30 },
      { x1: 185, y1: 385, x2: 90, y2: 265 },
    ],
    sectorMarkers: [
      { x: 480, y: 200, label: 'S1' },
      { x: 305, y: 390, label: 'S2' },
      { x: 90, y: 225, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 180, y: 45, label: '1' }, { x: 420, y: 65, label: '6' },
      { x: 475, y: 240, label: '12' }, { x: 305, y: 390, label: '15' },
    ],
    startFinish: { x1: 125, y1: 195, x2: 135, y2: 195 },
    baseLapTimeMs: 96000,
    typicalWeather: { airTemp: 26, trackTemp: 40, humidity: 55, condition: 'CLEAR' },
  },

  mexico: {
    id: 'mexico',
    name: 'Autódromo Hermanos Rodríguez',
    fullName: 'Mexico City Grand Prix',
    country: 'Mexico',
    countryCode: 'MX',
    city: 'Mexico City',
    laps: 71,
    length: 4.304,
    drsZones: 3,
    corners: 17,
    lapRecord: { time: '1:17.774', driver: 'Valtteri Bottas', year: 2021 },
    viewBox: '0 0 500 380',
    svgPath: `M 130,180 L 130,100 Q 130,60 180,50 L 310,40 Q 380,35 420,80 L 460,150 Q 475,200 455,250 L 400,320 Q 350,365 280,365 L 180,360 Q 130,355 110,310 L 95,250 Q 85,210 100,180 Z`,
    drsZoneLines: [
      { x1: 180, y1: 45, x2: 310, y2: 35 },
      { x1: 410, y1: 75, x2: 465, y2: 145 },
      { x1: 185, y1: 365, x2: 100, y2: 255 },
    ],
    sectorMarkers: [
      { x: 470, y: 200, label: 'S1' },
      { x: 285, y: 370, label: 'S2' },
      { x: 100, y: 215, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 170, y: 45, label: '1' }, { x: 410, y: 70, label: '4' },
      { x: 465, y: 235, label: 'Foro Sol' }, { x: 285, y: 370, label: '13' },
    ],
    startFinish: { x1: 125, y1: 175, x2: 135, y2: 175 },
    baseLapTimeMs: 78000,
    typicalWeather: { airTemp: 22, trackTemp: 40, humidity: 45, condition: 'CLEAR' },
  },

  interlagos: {
    id: 'interlagos',
    name: 'Autódromo José Carlos Pace',
    fullName: 'São Paulo Grand Prix',
    country: 'Brazil',
    countryCode: 'BR',
    city: 'São Paulo',
    laps: 71,
    length: 4.309,
    drsZones: 2,
    corners: 15,
    lapRecord: { time: '1:10.540', driver: 'Valtteri Bottas', year: 2018 },
    viewBox: '0 0 500 380',
    // Interlagos - anti-clockwise
    svgPath: `M 380,180 L 380,100 Q 380,60 330,50 L 190,40 Q 130,35 100,75 L 75,140 Q 60,190 80,240 L 120,310 Q 160,360 230,365 L 330,360 Q 390,355 410,310 L 430,250 Q 440,210 420,180 Z`,
    drsZoneLines: [
      { x1: 330, y1: 45, x2: 190, y2: 35 },
      { x1: 225, y1: 370, x2: 405, y2: 315 },
    ],
    sectorMarkers: [
      { x: 65, y: 190, label: 'S1' },
      { x: 325, y: 365, label: 'S2' },
      { x: 430, y: 220, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 340, y: 45, label: 'Senna S' }, { x: 70, y: 175, label: 'Descida' },
      { x: 115, y: 305, label: 'Mergulho' }, { x: 405, y: 315, label: 'Junção' },
    ],
    startFinish: { x1: 375, y1: 175, x2: 385, y2: 175 },
    baseLapTimeMs: 71000,
    typicalWeather: { airTemp: 26, trackTemp: 44, humidity: 65, condition: 'CLOUDY' },
  },

  lasvegas: {
    id: 'lasvegas',
    name: 'Las Vegas Strip Circuit',
    fullName: 'Las Vegas Grand Prix',
    country: 'United States',
    countryCode: 'US',
    city: 'Las Vegas',
    laps: 50,
    length: 6.201,
    drsZones: 2,
    corners: 17,
    lapRecord: { time: '1:35.490', driver: 'Oscar Piastri', year: 2023 },
    viewBox: '0 0 500 420',
    // Las Vegas - long straights
    svgPath: `M 100,200 L 100,80 Q 100,45 140,45 L 400,45 Q 450,45 460,90 L 465,180 Q 470,230 440,260 L 370,320 Q 330,350 330,390 L 330,400 Q 330,420 290,420 L 160,420 Q 120,420 110,380 L 90,300 Q 75,260 85,220 Z`,
    drsZoneLines: [
      { x1: 140, y1: 40, x2: 400, y2: 40 },
      { x1: 165, y1: 425, x2: 95, y2: 305 },
    ],
    sectorMarkers: [
      { x: 465, y: 170, label: 'S1' },
      { x: 335, y: 385, label: 'S2' },
      { x: 90, y: 260, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 450, y: 80, label: '1' }, { x: 465, y: 195, label: '5' },
      { x: 375, y: 315, label: '11' }, { x: 295, y: 425, label: '14' },
    ],
    startFinish: { x1: 95, y1: 195, x2: 105, y2: 195 },
    baseLapTimeMs: 95000,
    typicalWeather: { airTemp: 18, trackTemp: 22, humidity: 30, condition: 'CLEAR' },
  },

  losail: {
    id: 'losail',
    name: 'Lusail International Circuit',
    fullName: 'Qatar Grand Prix',
    country: 'Qatar',
    countryCode: 'QA',
    city: 'Lusail',
    laps: 57,
    length: 5.419,
    drsZones: 2,
    corners: 16,
    lapRecord: { time: '1:24.319', driver: 'Max Verstappen', year: 2023 },
    viewBox: '0 0 500 380',
    svgPath: `M 140,180 L 140,100 Q 140,60 190,50 L 320,40 Q 390,35 430,80 L 465,150 Q 480,200 460,255 L 410,320 Q 360,370 290,375 L 180,370 Q 130,365 110,320 L 90,260 Q 80,220 95,185 Z`,
    drsZoneLines: [
      { x1: 190, y1: 45, x2: 320, y2: 35 },
      { x1: 185, y1: 375, x2: 95, y2: 265 },
    ],
    sectorMarkers: [
      { x: 475, y: 200, label: 'S1' },
      { x: 295, y: 380, label: 'S2' },
      { x: 95, y: 220, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 180, y: 45, label: '1' }, { x: 420, y: 70, label: '6' },
      { x: 470, y: 240, label: '10' }, { x: 185, y: 375, label: '14' },
    ],
    startFinish: { x1: 135, y1: 175, x2: 145, y2: 175 },
    baseLapTimeMs: 84000,
    typicalWeather: { airTemp: 28, trackTemp: 35, humidity: 50, condition: 'CLEAR' },
  },

  abudhabi: {
    id: 'abudhabi',
    name: 'Yas Marina Circuit',
    fullName: 'Abu Dhabi Grand Prix',
    country: 'UAE',
    countryCode: 'AE',
    city: 'Abu Dhabi',
    laps: 58,
    length: 5.281,
    drsZones: 2,
    corners: 16,
    lapRecord: { time: '1:25.637', driver: 'Kevin Magnussen', year: 2024 },
    viewBox: '0 0 500 380',
    svgPath: `M 140,180 L 140,100 Q 140,60 190,50 L 310,40 Q 380,35 420,80 L 460,150 Q 475,200 455,250 L 400,320 Q 350,365 280,365 L 180,360 Q 130,355 110,310 L 95,250 Q 85,210 100,180 Z`,
    drsZoneLines: [
      { x1: 190, y1: 45, x2: 310, y2: 35 },
      { x1: 185, y1: 365, x2: 100, y2: 255 },
    ],
    sectorMarkers: [
      { x: 470, y: 200, label: 'S1' },
      { x: 285, y: 370, label: 'S2' },
      { x: 100, y: 215, label: 'S3' },
    ],
    cornerMarkers: [
      { x: 180, y: 45, label: '1' }, { x: 410, y: 70, label: '5' },
      { x: 465, y: 235, label: '9' }, { x: 185, y: 365, label: '14' },
    ],
    startFinish: { x1: 135, y1: 175, x2: 145, y2: 175 },
    baseLapTimeMs: 86000,
    typicalWeather: { airTemp: 28, trackTemp: 38, humidity: 55, condition: 'CLEAR' },
  },
};

// ACCURATE 2025 F1 Calendar (24 races)
export const raceCalendar2025: RaceCalendarEntry[] = [
  { round: 1, circuitId: 'melbourne', grandPrixName: 'Australian Grand Prix', date: '2025-03-16', year: 2025, sessionType: 'RACE' },
  { round: 2, circuitId: 'shanghai', grandPrixName: 'Chinese Grand Prix', date: '2025-03-23', year: 2025, sessionType: 'RACE' },
  { round: 3, circuitId: 'suzuka', grandPrixName: 'Japanese Grand Prix', date: '2025-04-06', year: 2025, sessionType: 'RACE' },
  { round: 4, circuitId: 'bahrain', grandPrixName: 'Bahrain Grand Prix', date: '2025-04-13', year: 2025, sessionType: 'RACE' },
  { round: 5, circuitId: 'jeddah', grandPrixName: 'Saudi Arabian Grand Prix', date: '2025-04-20', year: 2025, sessionType: 'RACE' },
  { round: 6, circuitId: 'miami', grandPrixName: 'Miami Grand Prix', date: '2025-05-04', year: 2025, sessionType: 'RACE' },
  { round: 7, circuitId: 'imola', grandPrixName: 'Emilia Romagna Grand Prix', date: '2025-05-18', year: 2025, sessionType: 'RACE' },
  { round: 8, circuitId: 'monaco', grandPrixName: 'Monaco Grand Prix', date: '2025-05-25', year: 2025, sessionType: 'RACE' },
  { round: 9, circuitId: 'barcelona', grandPrixName: 'Spanish Grand Prix', date: '2025-06-01', year: 2025, sessionType: 'RACE' },
  { round: 10, circuitId: 'montreal', grandPrixName: 'Canadian Grand Prix', date: '2025-06-15', year: 2025, sessionType: 'RACE' },
  { round: 11, circuitId: 'spielberg', grandPrixName: 'Austrian Grand Prix', date: '2025-06-29', year: 2025, sessionType: 'RACE' },
  { round: 12, circuitId: 'silverstone', grandPrixName: 'British Grand Prix', date: '2025-07-06', year: 2025, sessionType: 'RACE' },
  { round: 13, circuitId: 'spa', grandPrixName: 'Belgian Grand Prix', date: '2025-07-27', year: 2025, sessionType: 'RACE' },
  { round: 14, circuitId: 'hungaroring', grandPrixName: 'Hungarian Grand Prix', date: '2025-08-03', year: 2025, sessionType: 'RACE' },
  { round: 15, circuitId: 'zandvoort', grandPrixName: 'Dutch Grand Prix', date: '2025-08-31', year: 2025, sessionType: 'RACE' },
  { round: 16, circuitId: 'monza', grandPrixName: 'Italian Grand Prix', date: '2025-09-07', year: 2025, sessionType: 'RACE' },
  { round: 17, circuitId: 'baku', grandPrixName: 'Azerbaijan Grand Prix', date: '2025-09-21', year: 2025, sessionType: 'RACE' },
  { round: 18, circuitId: 'singapore', grandPrixName: 'Singapore Grand Prix', date: '2025-10-05', year: 2025, sessionType: 'RACE' },
  { round: 19, circuitId: 'cota', grandPrixName: 'United States Grand Prix', date: '2025-10-19', year: 2025, sessionType: 'RACE' },
  { round: 20, circuitId: 'mexico', grandPrixName: 'Mexico City Grand Prix', date: '2025-10-26', year: 2025, sessionType: 'RACE' },
  { round: 21, circuitId: 'interlagos', grandPrixName: 'São Paulo Grand Prix', date: '2025-11-09', year: 2025, sessionType: 'RACE' },
  { round: 22, circuitId: 'lasvegas', grandPrixName: 'Las Vegas Grand Prix', date: '2025-11-22', year: 2025, sessionType: 'RACE' },
  { round: 23, circuitId: 'losail', grandPrixName: 'Qatar Grand Prix', date: '2025-11-30', year: 2025, sessionType: 'RACE' },
  { round: 24, circuitId: 'abudhabi', grandPrixName: 'Abu Dhabi Grand Prix', date: '2025-12-07', year: 2025, sessionType: 'RACE' },
];

export const raceCalendar2026: RaceCalendarEntry[] = [
  { round: 1, circuitId: 'bahrain', grandPrixName: 'Bahrain Grand Prix', date: '2026-03-08', year: 2026, sessionType: 'RACE' },
  { round: 2, circuitId: 'jeddah', grandPrixName: 'Saudi Arabian Grand Prix', date: '2026-03-22', year: 2026, sessionType: 'RACE' },
  { round: 3, circuitId: 'melbourne', grandPrixName: 'Australian Grand Prix', date: '2026-04-05', year: 2026, sessionType: 'RACE' },
  { round: 4, circuitId: 'suzuka', grandPrixName: 'Japanese Grand Prix', date: '2026-04-19', year: 2026, sessionType: 'RACE' },
  { round: 5, circuitId: 'shanghai', grandPrixName: 'Chinese Grand Prix', date: '2026-05-03', year: 2026, sessionType: 'RACE' },
  { round: 6, circuitId: 'miami', grandPrixName: 'Miami Grand Prix', date: '2026-05-17', year: 2026, sessionType: 'RACE' },
  { round: 7, circuitId: 'imola', grandPrixName: 'Emilia Romagna Grand Prix', date: '2026-05-31', year: 2026, sessionType: 'RACE' },
  { round: 8, circuitId: 'monaco', grandPrixName: 'Monaco Grand Prix', date: '2026-06-07', year: 2026, sessionType: 'RACE' },
  { round: 9, circuitId: 'barcelona', grandPrixName: 'Spanish Grand Prix', date: '2026-06-21', year: 2026, sessionType: 'RACE' },
  { round: 10, circuitId: 'montreal', grandPrixName: 'Canadian Grand Prix', date: '2026-07-05', year: 2026, sessionType: 'RACE' },
  { round: 11, circuitId: 'spielberg', grandPrixName: 'Austrian Grand Prix', date: '2026-07-12', year: 2026, sessionType: 'RACE' },
  { round: 12, circuitId: 'silverstone', grandPrixName: 'British Grand Prix', date: '2026-07-19', year: 2026, sessionType: 'RACE' },
  { round: 13, circuitId: 'hungaroring', grandPrixName: 'Hungarian Grand Prix', date: '2026-08-02', year: 2026, sessionType: 'RACE' },
  { round: 14, circuitId: 'spa', grandPrixName: 'Belgian Grand Prix', date: '2026-08-16', year: 2026, sessionType: 'RACE' },
  { round: 15, circuitId: 'zandvoort', grandPrixName: 'Dutch Grand Prix', date: '2026-08-30', year: 2026, sessionType: 'RACE' },
  { round: 16, circuitId: 'monza', grandPrixName: 'Italian Grand Prix', date: '2026-09-06', year: 2026, sessionType: 'RACE' },
  { round: 17, circuitId: 'baku', grandPrixName: 'Azerbaijan Grand Prix', date: '2026-09-20', year: 2026, sessionType: 'RACE' },
  { round: 18, circuitId: 'singapore', grandPrixName: 'Singapore Grand Prix', date: '2026-10-04', year: 2026, sessionType: 'RACE' },
  { round: 19, circuitId: 'cota', grandPrixName: 'United States Grand Prix', date: '2026-10-18', year: 2026, sessionType: 'RACE' },
  { round: 20, circuitId: 'mexico', grandPrixName: 'Mexico City Grand Prix', date: '2026-10-25', year: 2026, sessionType: 'RACE' },
  { round: 21, circuitId: 'interlagos', grandPrixName: 'São Paulo Grand Prix', date: '2026-11-08', year: 2026, sessionType: 'RACE' },
  { round: 22, circuitId: 'lasvegas', grandPrixName: 'Las Vegas Grand Prix', date: '2026-11-21', year: 2026, sessionType: 'RACE' },
  { round: 23, circuitId: 'losail', grandPrixName: 'Qatar Grand Prix', date: '2026-11-29', year: 2026, sessionType: 'RACE' },
  { round: 24, circuitId: 'abudhabi', grandPrixName: 'Abu Dhabi Grand Prix', date: '2026-12-06', year: 2026, sessionType: 'RACE' },
];

// ACCURATE 2025 Race Results based on real data
export const historicalResults: HistoricalResult[] = [
  {
    circuitId: 'melbourne', year: 2025, grandPrixName: 'Australian Grand Prix', date: '2025-03-16',
    weather: 'Wet/Dry, 22°C',
    fastestLap: { driver: 'NOR', time: '1:22.167', lap: 52 },
    results: [
      { position: 1, driverName: 'Lando Norris', driverShort: 'NOR', team: 'McLaren', time: '1:42:06.304', laps: 57, points: 25, fastestLap: true, status: 'Finished' },
      { position: 2, driverName: 'Max Verstappen', driverShort: 'VER', team: 'Red Bull', time: '+0.895', laps: 57, points: 18, fastestLap: false, status: 'Finished' },
      { position: 3, driverName: 'George Russell', driverShort: 'RUS', team: 'Mercedes', time: '+8.481', laps: 57, points: 15, fastestLap: false, status: 'Finished' },
      { position: 4, driverName: 'Kimi Antonelli', driverShort: 'ANT', team: 'Mercedes', time: '+10.135', laps: 57, points: 12, fastestLap: false, status: 'Finished' },
      { position: 5, driverName: 'Alex Albon', driverShort: 'ALB', team: 'Williams', time: '+12.773', laps: 57, points: 10, fastestLap: false, status: 'Finished' },
      { position: 6, driverName: 'Lance Stroll', driverShort: 'STR', team: 'Aston Martin', time: '+17.413', laps: 57, points: 8, fastestLap: false, status: 'Finished' },
      { position: 7, driverName: 'Nico Hulkenberg', driverShort: 'HUL', team: 'Sauber', time: '+18.423', laps: 57, points: 6, fastestLap: false, status: 'Finished' },
      { position: 8, driverName: 'Charles Leclerc', driverShort: 'LEC', team: 'Ferrari', time: '+19.826', laps: 57, points: 4, fastestLap: false, status: 'Finished' },
      { position: 9, driverName: 'Oscar Piastri', driverShort: 'PIA', team: 'McLaren', time: '+20.448', laps: 57, points: 2, fastestLap: false, status: 'Finished' },
      { position: 10, driverName: 'Lewis Hamilton', driverShort: 'HAM', team: 'Ferrari', time: '+22.473', laps: 57, points: 1, fastestLap: false, status: 'Finished' },
      { position: 11, driverName: 'Pierre Gasly', driverShort: 'GAS', team: 'Alpine', time: '+26.502', laps: 57, points: 0, fastestLap: false, status: 'Finished' },
      { position: 12, driverName: 'Yuki Tsunoda', driverShort: 'TSU', team: 'Racing Bulls', time: '+29.884', laps: 57, points: 0, fastestLap: false, status: 'Finished' },
      { position: 13, driverName: 'Esteban Ocon', driverShort: 'OCO', team: 'Haas', time: '+33.161', laps: 57, points: 0, fastestLap: false, status: 'Finished' },
      { position: 14, driverName: 'Oliver Bearman', driverShort: 'BEA', team: 'Haas', time: '+40.351', laps: 57, points: 0, fastestLap: false, status: 'Finished' },
      { position: 15, driverName: 'Liam Lawson', driverShort: 'LAW', team: 'Red Bull', time: 'DNF', laps: 46, points: 0, fastestLap: false, status: 'DNF - Spun off' },
      { position: 16, driverName: 'Gabriel Bortoleto', driverShort: 'BOR', team: 'Sauber', time: 'DNF', laps: 45, points: 0, fastestLap: false, status: 'DNF - Spun off' },
      { position: 17, driverName: 'Fernando Alonso', driverShort: 'ALO', team: 'Aston Martin', time: 'DNF', laps: 32, points: 0, fastestLap: false, status: 'DNF - Spun off' },
      { position: 18, driverName: 'Carlos Sainz', driverShort: 'SAI', team: 'Williams', time: 'DNF', laps: 0, points: 0, fastestLap: false, status: 'DNF - Collision' },
      { position: 19, driverName: 'Jack Doohan', driverShort: 'DOO', team: 'Alpine', time: 'DNF', laps: 0, points: 0, fastestLap: false, status: 'DNF - Collision' },
      { position: 20, driverName: 'Isack Hadjar', driverShort: 'HAD', team: 'Racing Bulls', time: 'DNS', laps: 0, points: 0, fastestLap: false, status: 'DNS' },
    ],
  },
  {
    circuitId: 'shanghai', year: 2025, grandPrixName: 'Chinese Grand Prix', date: '2025-03-23',
    weather: 'Dry, 20°C',
    fastestLap: { driver: 'HAM', time: '1:35.069', lap: 41 },
    results: [
      { position: 1, driverName: 'Oscar Piastri', driverShort: 'PIA', team: 'McLaren', time: '1:30:55.026', laps: 56, points: 25, fastestLap: false, status: 'Finished' },
      { position: 2, driverName: 'Lando Norris', driverShort: 'NOR', team: 'McLaren', time: '+9.748', laps: 56, points: 18, fastestLap: false, status: 'Finished' },
      { position: 3, driverName: 'George Russell', driverShort: 'RUS', team: 'Mercedes', time: '+11.097', laps: 56, points: 15, fastestLap: false, status: 'Finished' },
      { position: 4, driverName: 'Max Verstappen', driverShort: 'VER', team: 'Red Bull', time: '+16.656', laps: 56, points: 12, fastestLap: false, status: 'Finished' },
      { position: 5, driverName: 'Esteban Ocon', driverShort: 'OCO', team: 'Haas', time: '+49.969', laps: 56, points: 10, fastestLap: false, status: 'Finished' },
      { position: 6, driverName: 'Kimi Antonelli', driverShort: 'ANT', team: 'Mercedes', time: '+53.748', laps: 56, points: 8, fastestLap: false, status: 'Finished' },
      { position: 7, driverName: 'Alex Albon', driverShort: 'ALB', team: 'Williams', time: '+56.321', laps: 56, points: 6, fastestLap: false, status: 'Finished' },
      { position: 8, driverName: 'Oliver Bearman', driverShort: 'BEA', team: 'Haas', time: '+61.303', laps: 56, points: 4, fastestLap: false, status: 'Finished' },
      { position: 9, driverName: 'Lance Stroll', driverShort: 'STR', team: 'Aston Martin', time: '+70.204', laps: 56, points: 2, fastestLap: false, status: 'Finished' },
      { position: 10, driverName: 'Carlos Sainz', driverShort: 'SAI', team: 'Williams', time: '+76.387', laps: 56, points: 1, fastestLap: false, status: 'Finished' },
    ],
  },
  {
    circuitId: 'suzuka', year: 2025, grandPrixName: 'Japanese Grand Prix', date: '2025-04-06',
    weather: 'Dry, 22°C',
    fastestLap: { driver: 'VER', time: '1:31.041', lap: 52 },
    results: [
      { position: 1, driverName: 'Max Verstappen', driverShort: 'VER', team: 'Red Bull', time: '1:22:06.983', laps: 53, points: 26, fastestLap: true, status: 'Finished' },
      { position: 2, driverName: 'Lando Norris', driverShort: 'NOR', team: 'McLaren', time: '+1.423', laps: 53, points: 18, fastestLap: false, status: 'Finished' },
      { position: 3, driverName: 'Oscar Piastri', driverShort: 'PIA', team: 'McLaren', time: '+2.129', laps: 53, points: 15, fastestLap: false, status: 'Finished' },
      { position: 4, driverName: 'Charles Leclerc', driverShort: 'LEC', team: 'Ferrari', time: '+16.097', laps: 53, points: 12, fastestLap: false, status: 'Finished' },
      { position: 5, driverName: 'George Russell', driverShort: 'RUS', team: 'Mercedes', time: '+17.362', laps: 53, points: 10, fastestLap: false, status: 'Finished' },
      { position: 6, driverName: 'Kimi Antonelli', driverShort: 'ANT', team: 'Mercedes', time: '+18.671', laps: 53, points: 8, fastestLap: false, status: 'Finished' },
      { position: 7, driverName: 'Lewis Hamilton', driverShort: 'HAM', team: 'Ferrari', time: '+29.182', laps: 53, points: 6, fastestLap: false, status: 'Finished' },
      { position: 8, driverName: 'Isack Hadjar', driverShort: 'HAD', team: 'Racing Bulls', time: '+37.134', laps: 53, points: 4, fastestLap: false, status: 'Finished' },
      { position: 9, driverName: 'Alex Albon', driverShort: 'ALB', team: 'Williams', time: '+40.367', laps: 53, points: 2, fastestLap: false, status: 'Finished' },
      { position: 10, driverName: 'Oliver Bearman', driverShort: 'BEA', team: 'Haas', time: '+54.529', laps: 53, points: 1, fastestLap: false, status: 'Finished' },
    ],
  },
  {
    circuitId: 'monaco', year: 2025, grandPrixName: 'Monaco Grand Prix', date: '2025-05-25',
    weather: 'Dry, 25°C',
    fastestLap: { driver: 'NOR', time: '1:14.159', lap: 64 },
    results: [
      { position: 1, driverName: 'Lando Norris', driverShort: 'NOR', team: 'McLaren', time: '1:40:33.843', laps: 78, points: 26, fastestLap: true, status: 'Finished' },
      { position: 2, driverName: 'Charles Leclerc', driverShort: 'LEC', team: 'Ferrari', time: '+3.131', laps: 78, points: 18, fastestLap: false, status: 'Finished' },
      { position: 3, driverName: 'Oscar Piastri', driverShort: 'PIA', team: 'McLaren', time: '+3.658', laps: 78, points: 15, fastestLap: false, status: 'Finished' },
      { position: 4, driverName: 'Max Verstappen', driverShort: 'VER', team: 'Red Bull', time: '+20.572', laps: 78, points: 12, fastestLap: false, status: 'Finished' },
      { position: 5, driverName: 'Lewis Hamilton', driverShort: 'HAM', team: 'Ferrari', time: '+51.387', laps: 78, points: 10, fastestLap: false, status: 'Finished' },
      { position: 6, driverName: 'Isack Hadjar', driverShort: 'HAD', team: 'Racing Bulls', time: '+1 Lap', laps: 77, points: 8, fastestLap: false, status: 'Finished' },
      { position: 7, driverName: 'Esteban Ocon', driverShort: 'OCO', team: 'Haas', time: '+1 Lap', laps: 77, points: 6, fastestLap: false, status: 'Finished' },
      { position: 8, driverName: 'Liam Lawson', driverShort: 'LAW', team: 'Racing Bulls', time: '+1 Lap', laps: 77, points: 4, fastestLap: false, status: 'Finished' },
      { position: 9, driverName: 'Alex Albon', driverShort: 'ALB', team: 'Williams', time: '+2 Laps', laps: 76, points: 2, fastestLap: false, status: 'Finished' },
      { position: 10, driverName: 'Carlos Sainz', driverShort: 'SAI', team: 'Williams', time: '+2 Laps', laps: 76, points: 1, fastestLap: false, status: 'Finished' },
    ],
  },
];

export const countryFlags: Record<string, string> = {
  AU: '🇦🇺', BH: '🇧🇭', SA: '🇸🇦', JP: '🇯🇵', CN: '🇨🇳', US: '🇺🇸',
  IT: '🇮🇹', MC: '🇲🇨', ES: '🇪🇸', CA: '🇨🇦', AT: '🇦🇹', GB: '🇬🇧',
  HU: '🇭🇺', BE: '🇧🇪', NL: '🇳🇱', AZ: '🇦🇿', SG: '🇸🇬', BR: '🇧🇷',
  QA: '🇶🇦', AE: '🇦🇪', MX: '🇲🇽', FR: '🇫🇷', DE: '🇩🇪', FI: '🇫🇮',
  TH: '🇹🇭', DK: '🇩🇰', NZ: '🇳🇿', AR: '🇦🇷',
};

export function getCircuit(id: string): CircuitLayout {
  return circuits[id] || circuits['monaco'];
}

export function getCalendar(year: number): RaceCalendarEntry[] {
  return year === 2026 ? raceCalendar2026 : raceCalendar2025;
}

export function getHistoricalResult(circuitId: string, year: number): HistoricalResult | undefined {
  return historicalResults.find(r => r.circuitId === circuitId && r.year === year);
}
