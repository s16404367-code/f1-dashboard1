import React from 'react';
import { DriverRaceData } from '../data/simulation';
import { teams } from '../data/teams';
import { Gauge } from 'lucide-react';

interface SpeedTrapProps {
  drivers: DriverRaceData[];
}

export const SpeedTrap: React.FC<SpeedTrapProps> = ({ drivers }) => {
  // Sort by current speed
  const sorted = [...drivers].sort((a, b) => b.telemetry.speed - a.telemetry.speed);
  const top5 = sorted.slice(0, 5);
  const maxSpeed = Math.max(...top5.map(d => d.telemetry.speed));

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1 h-5 bg-f1-yellow rounded-full" />
        <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
          Speed Trap
        </h2>
        <Gauge className="w-3.5 h-3.5 text-f1-text-muted ml-auto" />
      </div>

      <div className="flex-1 p-3 space-y-3">
        {top5.map((d, idx) => {
          const team = teams[d.driver.teamId];
          const pct = (d.telemetry.speed / maxSpeed) * 100;
          
          return (
            <div key={d.driver.id} className="space-y-1">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-f1-text-muted w-4">{idx + 1}.</span>
                  <span className="text-xs font-bold font-mono" style={{ color: team.color }}>
                    {d.driver.shortName}
                  </span>
                </div>
                <span className="text-sm font-bold font-mono text-white">
                  {d.telemetry.speed.toFixed(0)}
                  <span className="text-[10px] text-f1-text-muted ml-1">km/h</span>
                </span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${team.color}80, ${team.color})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
