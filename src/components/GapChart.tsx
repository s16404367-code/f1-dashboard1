import React from 'react';
import { DriverRaceData } from '../data/simulation';
import { teams } from '../data/teams';
import { ArrowLeftRight } from 'lucide-react';

interface GapChartProps {
  drivers: DriverRaceData[];
}

export const GapChart: React.FC<GapChartProps> = ({ drivers }) => {
  // Parse gap strings to numbers for visualization
  const parseGap = (gap: string): number => {
    if (gap === 'LEADER' || gap === '—') return 0;
    const cleaned = gap.replace('+', '');
    return parseFloat(cleaned) || 0;
  };

  const top10 = drivers.slice(0, 10);
  const maxGap = Math.max(...top10.map(d => parseGap(d.gapToLeader)), 1);

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1 h-5 bg-f1-orange rounded-full" />
        <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
          Gap Analysis
        </h2>
        <ArrowLeftRight className="w-3.5 h-3.5 text-f1-text-muted ml-auto" />
      </div>

      {/* Bars */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {top10.map((d) => {
          const team = teams[d.driver.teamId];
          const gap = parseGap(d.gapToLeader);
          const barWidth = d.position === 1 ? 100 : Math.max(5, (gap / maxGap) * 100);
          const interval = parseGap(d.gapToAhead);

          return (
            <div key={d.driver.id} className="flex items-center gap-2 group">
              {/* Position */}
              <span className="text-xs font-mono font-bold text-f1-text-muted w-5 text-right shrink-0">
                {d.position}
              </span>
              
              {/* Driver tag */}
              <div
                className="text-[10px] font-bold font-mono px-1.5 py-0.5 rounded w-10 text-center shrink-0"
                style={{ backgroundColor: team.color + '20', color: team.color }}
              >
                {d.driver.shortName}
              </div>

              {/* Bar */}
              <div className="flex-1 relative h-5">
                <div
                  className="absolute left-0 top-0 h-full rounded-r transition-all duration-500 flex items-center"
                  style={{
                    width: d.position === 1 ? '100%' : `${barWidth}%`,
                    backgroundColor: team.color + '25',
                    borderLeft: `2px solid ${team.color}`,
                  }}
                >
                  {/* Interval marker */}
                  {d.position > 1 && interval > 0 && (
                    <div
                      className="absolute right-0 top-0 h-full rounded-r opacity-50"
                      style={{
                        width: `${Math.min(100, (interval / gap) * 100)}%`,
                        backgroundColor: team.color + '15',
                      }}
                    />
                  )}
                </div>
              </div>

              {/* Gap value */}
              <span className="text-xs font-mono text-f1-text-dim w-16 text-right shrink-0">
                {d.position === 1 ? (
                  <span className="text-f1-green">LEADER</span>
                ) : (
                  d.gapToLeader
                )}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer legend */}
      <div className="px-4 py-2 border-t border-white/5 flex items-center justify-between">
        <span className="text-[9px] text-f1-text-muted font-mono">Bar = gap to leader</span>
        <span className="text-[9px] text-f1-text-muted font-mono">Top 10 shown</span>
      </div>
    </div>
  );
};
