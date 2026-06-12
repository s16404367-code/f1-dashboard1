import React from 'react';
import { DriverRaceData, getTyreColor } from '../data/simulation';
import { teams } from '../data/teams';
import { CircleDot } from 'lucide-react';

interface TyreStrategyProps {
  drivers: DriverRaceData[];
}

export const TyreStrategy: React.FC<TyreStrategyProps> = ({ drivers }) => {
  const top10 = drivers.slice(0, 10);

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1 h-5 bg-f1-purple rounded-full" />
        <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
          Tyre Strategy
        </h2>
        <CircleDot className="w-3.5 h-3.5 text-f1-text-muted ml-auto" />
      </div>

      {/* Legend */}
      <div className="flex items-center gap-3 px-4 py-2 border-b border-white/5">
        {['SOFT', 'MEDIUM', 'HARD'].map(compound => (
          <div key={compound} className="flex items-center gap-1">
            <div
              className="w-3 h-3 rounded-full border-2"
              style={{ borderColor: getTyreColor(compound as any) }}
            />
            <span className="text-[10px] text-f1-text-muted font-mono">{compound}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {top10.map((d) => {
          const team = teams[d.driver.teamId];
          const tyreColor = getTyreColor(d.tyre.compound);
          const wearPct = d.tyre.wear;

          return (
            <div key={d.driver.id} className="flex items-center gap-2">
              {/* Driver */}
              <div className="flex items-center gap-1.5 w-16 shrink-0">
                <span className="text-[10px] font-mono text-f1-text-muted w-4 text-right">{d.position}</span>
                <span className="text-[11px] font-bold font-mono" style={{ color: team.color }}>
                  {d.driver.shortName}
                </span>
              </div>

              {/* Tyre visual */}
              <div
                className="w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0"
                style={{ borderColor: tyreColor }}
              >
                <span className="text-[7px] font-bold" style={{ color: tyreColor }}>
                  {d.tyre.compound[0]}
                </span>
              </div>

              {/* Wear bar */}
              <div className="flex-1">
                <div className="h-3 bg-white/5 rounded-full overflow-hidden relative">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${100 - wearPct}%`,
                      backgroundColor: wearPct > 70 ? '#e10600' : wearPct > 40 ? '#ffc107' : tyreColor,
                      opacity: 0.7,
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-[8px] font-mono text-white/80">{d.tyre.age} laps</span>
                  </div>
                </div>
              </div>

              {/* Pit stops */}
              <div className="flex gap-0.5 shrink-0">
                {Array.from({ length: Math.max(0, d.pitStops) }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-3 rounded-sm bg-white/30"
                  />
                ))}
                {d.pitStops === 0 && (
                  <span className="text-[9px] text-f1-text-muted font-mono">0</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
