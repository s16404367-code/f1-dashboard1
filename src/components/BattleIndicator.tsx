import React from 'react';
import { DriverRaceData } from '../data/simulation';
import { teams } from '../data/teams';
import { Swords } from 'lucide-react';

interface BattleIndicatorProps {
  drivers: DriverRaceData[];
}

interface Battle {
  driver1: DriverRaceData;
  driver2: DriverRaceData;
  gap: number;
}

export const BattleIndicator: React.FC<BattleIndicatorProps> = ({ drivers }) => {
  // Find close battles (gap < 1.5 seconds)
  const battles: Battle[] = [];
  for (let i = 0; i < drivers.length - 1; i++) {
    const gapStr = drivers[i + 1].gapToAhead;
    const gap = parseFloat(gapStr.replace('+', '')) || 999;
    if (gap < 2.0) {
      battles.push({ driver1: drivers[i], driver2: drivers[i + 1], gap });
    }
  }

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1 h-5 bg-f1-red rounded-full" />
        <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
          On-Track Battles
        </h2>
        <div className="ml-auto flex items-center gap-1 bg-red-500/10 px-2 py-0.5 rounded">
          <Swords className="w-3 h-3 text-f1-red" />
          <span className="text-[10px] font-mono text-f1-red">{battles.length}</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {battles.length === 0 ? (
          <div className="flex items-center justify-center h-full text-f1-text-muted text-xs font-mono">
            No close battles detected
          </div>
        ) : (
          battles.map((battle, idx) => {
            const team1 = teams[battle.driver1.driver.teamId];
            const team2 = teams[battle.driver2.driver.teamId];
            const intensity = battle.gap < 0.5 ? 'INTENSE' : battle.gap < 1.0 ? 'CLOSE' : 'DEVELOPING';
            const intensityColor = battle.gap < 0.5 ? '#e10600' : battle.gap < 1.0 ? '#ffc107' : '#00d26a';

            return (
              <div
                key={idx}
                className="bg-white/[0.03] rounded-lg p-3 border-l-2 transition-all"
                style={{ borderLeftColor: intensityColor }}
              >
                {/* Position badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-f1-text-muted font-mono">
                    P{battle.driver1.position} vs P{battle.driver2.position}
                  </span>
                  <span
                    className="text-[9px] font-bold font-mono px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: intensityColor + '20', color: intensityColor }}
                  >
                    {intensity}
                  </span>
                </div>

                {/* Drivers */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="text-sm font-bold font-mono"
                      style={{ color: team1.color }}
                    >
                      {battle.driver1.driver.shortName}
                    </span>
                    <span className="text-[10px] text-f1-text-muted">{team1.shortName}</span>
                  </div>

                  <div className="flex items-center gap-1 bg-white/5 px-2 py-1 rounded">
                    <Swords className="w-3 h-3 text-f1-text-dim" />
                    <span className="text-xs font-mono font-bold text-white">{battle.gap.toFixed(3)}s</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-f1-text-muted">{team2.shortName}</span>
                    <span
                      className="text-sm font-bold font-mono"
                      style={{ color: team2.color }}
                    >
                      {battle.driver2.driver.shortName}
                    </span>
                  </div>
                </div>

                {/* Speed comparison */}
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <div className="text-center">
                    <span className="text-[9px] text-f1-text-muted font-mono">
                      {battle.driver1.telemetry.speed.toFixed(0)} km/h
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-[9px] text-f1-text-muted font-mono">
                      {battle.driver2.telemetry.speed.toFixed(0)} km/h
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
