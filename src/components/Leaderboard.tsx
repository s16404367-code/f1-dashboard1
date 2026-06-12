import React from 'react';
import { DriverRaceData, getTyreColor } from '../data/simulation';
import { teams } from '../data/teams';
import { ChevronUp, ChevronDown, Minus, Zap } from 'lucide-react';

interface LeaderboardProps {
  drivers: DriverRaceData[];
  fastestLap: { driver: string; time: string };
  onSelectDriver: (driver: DriverRaceData) => void;
  selectedDriverId: number | null;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ drivers, fastestLap, onSelectDriver, selectedDriverId }) => {
  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-1 h-5 bg-f1-red rounded-full" />
          <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
            Race Standings
          </h2>
        </div>
        <div className="flex items-center gap-1.5 bg-purple-500/10 px-2 py-1 rounded-md">
          <Zap className="w-3 h-3 text-purple-400" />
          <span className="text-[10px] font-mono text-purple-400">{fastestLap.driver} {fastestLap.time}</span>
        </div>
      </div>

      {/* Column Headers */}
      <div className="grid grid-cols-[32px_40px_1fr_70px_70px_70px_50px_40px] px-3 py-2 text-[10px] font-mono text-f1-text-muted uppercase border-b border-white/5">
        <span>Pos</span>
        <span></span>
        <span>Driver</span>
        <span className="text-right">Gap</span>
        <span className="text-right">Int</span>
        <span className="text-right">Last</span>
        <span className="text-center">Tyre</span>
        <span className="text-center">Pit</span>
      </div>

      {/* Driver Rows */}
      <div className="flex-1 overflow-y-auto">
        {drivers.map((d) => {
          const team = teams[d.driver.teamId];
          const isSelected = selectedDriverId === d.driver.id;
          const isFastestLap = fastestLap.driver === d.driver.shortName;
          
          return (
            <div
              key={d.driver.id}
              onClick={() => onSelectDriver(d)}
              className={`grid grid-cols-[32px_40px_1fr_70px_70px_70px_50px_40px] px-3 py-2 items-center cursor-pointer transition-all duration-200 border-b border-white/[0.03] hover:bg-white/5 ${
                isSelected ? 'bg-white/[0.08] border-l-2' : ''
              } ${d.status === 'DNF' ? 'opacity-40' : ''}`}
              style={{ borderLeftColor: isSelected ? team.color : 'transparent' }}
            >
              {/* Position */}
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold font-mono text-white w-5 text-right">
                  {d.position}
                </span>
                {d.positionChange > 0 && <ChevronUp className="w-3 h-3 text-f1-green" />}
                {d.positionChange < 0 && <ChevronDown className="w-3 h-3 text-f1-red" />}
                {d.positionChange === 0 && <Minus className="w-3 h-3 text-f1-text-muted opacity-30" />}
              </div>

              {/* Number */}
              <div
                className="text-xs font-bold font-mono px-1.5 py-0.5 rounded text-center"
                style={{ backgroundColor: team.color + '30', color: team.color }}
              >
                {d.driver.number}
              </div>

              {/* Name & Team */}
              <div className="flex flex-col min-w-0">
                <span className="text-xs font-semibold text-white truncate">
                  {d.driver.shortName}
                  {isFastestLap && (
                    <span className="ml-1.5 text-[9px] text-purple-400">⚡FL</span>
                  )}
                </span>
                <span className="text-[10px] text-f1-text-muted truncate">{team.shortName}</span>
              </div>

              {/* Gap to Leader */}
              <div className="text-right">
                <span className={`text-xs font-mono ${d.position === 1 ? 'text-f1-green font-bold' : 'text-f1-text-dim'}`}>
                  {d.gapToLeader}
                </span>
              </div>

              {/* Interval */}
              <div className="text-right">
                <span className="text-xs font-mono text-f1-text-dim">{d.gapToAhead}</span>
              </div>

              {/* Last Lap */}
              <div className="text-right">
                <span className="text-xs font-mono text-f1-text-dim">{d.lastLapTime}</span>
              </div>

              {/* Tyre */}
              <div className="flex items-center justify-center gap-1">
                <div
                  className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                  style={{ borderColor: getTyreColor(d.tyre.compound) }}
                >
                  <span className="text-[7px] font-bold" style={{ color: getTyreColor(d.tyre.compound) }}>
                    {d.tyre.compound[0]}
                  </span>
                </div>
                <span className="text-[10px] text-f1-text-muted font-mono">{d.tyre.age}</span>
              </div>

              {/* Pit Stops */}
              <div className="text-center">
                <span className="text-xs font-mono text-f1-text-muted">{d.pitStops}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
