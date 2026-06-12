export interface Team {
  id: string;
  name: string;
  shortName: string;
  color: string;
  engine: string;
}

// 2025 F1 Teams with accurate colors and engines
export const teams: Record<string, Team> = {
  redbull: { id: 'redbull', name: 'Oracle Red Bull Racing', shortName: 'Red Bull', color: '#3671C6', engine: 'Honda RBPT' },
  mclaren: { id: 'mclaren', name: 'McLaren F1 Team', shortName: 'McLaren', color: '#FF8000', engine: 'Mercedes' },
  ferrari: { id: 'ferrari', name: 'Scuderia Ferrari HP', shortName: 'Ferrari', color: '#E8002D', engine: 'Ferrari' },
  mercedes: { id: 'mercedes', name: 'Mercedes-AMG PETRONAS F1', shortName: 'Mercedes', color: '#27F4D2', engine: 'Mercedes' },
  astonmartin: { id: 'astonmartin', name: 'Aston Martin Aramco F1', shortName: 'Aston Martin', color: '#229971', engine: 'Mercedes' },
  alpine: { id: 'alpine', name: 'BWT Alpine F1 Team', shortName: 'Alpine', color: '#FF87BC', engine: 'Renault' },
  williams: { id: 'williams', name: 'Atlassian Williams Racing', shortName: 'Williams', color: '#64C4FF', engine: 'Mercedes' },
  haas: { id: 'haas', name: 'MoneyGram Haas F1 Team', shortName: 'Haas', color: '#B6BABD', engine: 'Ferrari' },
  sauber: { id: 'sauber', name: 'Stake F1 Team Kick Sauber', shortName: 'Sauber', color: '#52E252', engine: 'Ferrari' },
  rb: { id: 'rb', name: 'Visa Cash App Racing Bulls', shortName: 'Racing Bulls', color: '#6692FF', engine: 'Honda RBPT' },
};

export interface Driver {
  id: number;
  name: string;
  shortName: string;
  number: number;
  teamId: string;
  nationality: string;
  countryCode: string;
}

// 2025 F1 Driver Lineup - ACCURATE as of current season
export const drivers: Driver[] = [
  // Red Bull Racing (Verstappen + Tsunoda after driver swap)
  { id: 1, name: 'Max Verstappen', shortName: 'VER', number: 1, teamId: 'redbull', nationality: 'Dutch', countryCode: 'NL' },
  { id: 2, name: 'Yuki Tsunoda', shortName: 'TSU', number: 22, teamId: 'redbull', nationality: 'Japanese', countryCode: 'JP' },
  
  // McLaren
  { id: 3, name: 'Lando Norris', shortName: 'NOR', number: 4, teamId: 'mclaren', nationality: 'British', countryCode: 'GB' },
  { id: 4, name: 'Oscar Piastri', shortName: 'PIA', number: 81, teamId: 'mclaren', nationality: 'Australian', countryCode: 'AU' },
  
  // Ferrari (Hamilton joined from Mercedes)
  { id: 5, name: 'Charles Leclerc', shortName: 'LEC', number: 16, teamId: 'ferrari', nationality: 'Monégasque', countryCode: 'MC' },
  { id: 6, name: 'Lewis Hamilton', shortName: 'HAM', number: 44, teamId: 'ferrari', nationality: 'British', countryCode: 'GB' },
  
  // Mercedes (Antonelli rookie)
  { id: 7, name: 'George Russell', shortName: 'RUS', number: 63, teamId: 'mercedes', nationality: 'British', countryCode: 'GB' },
  { id: 8, name: 'Kimi Antonelli', shortName: 'ANT', number: 12, teamId: 'mercedes', nationality: 'Italian', countryCode: 'IT' },
  
  // Aston Martin
  { id: 9, name: 'Fernando Alonso', shortName: 'ALO', number: 14, teamId: 'astonmartin', nationality: 'Spanish', countryCode: 'ES' },
  { id: 10, name: 'Lance Stroll', shortName: 'STR', number: 18, teamId: 'astonmartin', nationality: 'Canadian', countryCode: 'CA' },
  
  // Alpine (Colapinto replaced Doohan mid-season)
  { id: 11, name: 'Pierre Gasly', shortName: 'GAS', number: 10, teamId: 'alpine', nationality: 'French', countryCode: 'FR' },
  { id: 12, name: 'Franco Colapinto', shortName: 'COL', number: 43, teamId: 'alpine', nationality: 'Argentine', countryCode: 'AR' },
  
  // Williams (Sainz joined from Ferrari)
  { id: 13, name: 'Alex Albon', shortName: 'ALB', number: 23, teamId: 'williams', nationality: 'Thai', countryCode: 'TH' },
  { id: 14, name: 'Carlos Sainz', shortName: 'SAI', number: 55, teamId: 'williams', nationality: 'Spanish', countryCode: 'ES' },
  
  // Haas (Ocon + Bearman)
  { id: 15, name: 'Esteban Ocon', shortName: 'OCO', number: 31, teamId: 'haas', nationality: 'French', countryCode: 'FR' },
  { id: 16, name: 'Oliver Bearman', shortName: 'BEA', number: 87, teamId: 'haas', nationality: 'British', countryCode: 'GB' },
  
  // Sauber (Hulkenberg + Bortoleto rookies, future Audi)
  { id: 17, name: 'Nico Hulkenberg', shortName: 'HUL', number: 27, teamId: 'sauber', nationality: 'German', countryCode: 'DE' },
  { id: 18, name: 'Gabriel Bortoleto', shortName: 'BOR', number: 5, teamId: 'sauber', nationality: 'Brazilian', countryCode: 'BR' },
  
  // Racing Bulls (Lawson + Hadjar after swap)
  { id: 19, name: 'Liam Lawson', shortName: 'LAW', number: 30, teamId: 'rb', nationality: 'New Zealander', countryCode: 'NZ' },
  { id: 20, name: 'Isack Hadjar', shortName: 'HAD', number: 6, teamId: 'rb', nationality: 'French', countryCode: 'FR' },
];
