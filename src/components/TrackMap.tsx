import React, { useMemo } from 'react';
import { DriverRaceData } from '../data/simulation';
import { teams } from '../data/teams';
import { CircuitLayout } from '../data/circuits';

interface TrackMapProps {
  drivers: DriverRaceData[];
  selectedDriverId: number | null;
  onSelectDriver: (driver: DriverRaceData) => void;
  circuit: CircuitLayout;
}

export const TrackMap: React.FC<TrackMapProps> = ({ drivers, selectedDriverId, onSelectDriver, circuit }) => {
  const trackPath = useMemo(() => circuit.svgPath, [circuit]);
  const viewBox = useMemo(() => circuit.viewBox, [circuit]);

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-2.5 border-b border-white/5 flex items-center gap-2 shrink-0">
        <div className="w-1 h-5 bg-f1-cyan rounded-full" />
        <h2 className="font-[Orbitron] text-xs font-bold tracking-wider text-white uppercase">
          Track Map
        </h2>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-[10px] text-f1-text-muted font-mono">{circuit.length} km</span>
          <span className="text-[10px] text-f1-text-muted">•</span>
          <span className="text-[10px] text-f1-text-muted font-mono">{circuit.corners} corners</span>
          <span className="text-[10px] text-f1-text-muted">•</span>
          <span className="text-[10px] text-f1-cyan font-mono">{circuit.drsZones} DRS</span>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative flex items-center justify-center p-3 min-h-0">
        <svg
          viewBox={viewBox}
          className="w-full h-full"
          style={{
            filter: 'drop-shadow(0 0 15px rgba(255,255,255,0.04))',
            maxHeight: '100%',
          }}
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Dark background glow */}
          <defs>
            <filter id="trackGlow">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <filter id="cornerGlow">
              <feGaussianBlur stdDeviation="2" />
            </filter>
          </defs>

          {/* Track shadow (outermost) */}
          <path
            d={trackPath}
            fill="none"
            stroke="#222"
            strokeWidth="28"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          />

          {/* Kerb markers (red-white stripes simulated) */}
          <path
            d={trackPath}
            fill="none"
            stroke="#cc0000"
            strokeWidth="22"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.12"
          />

          {/* Track surface */}
          <path
            d={trackPath}
            fill="none"
            stroke="#444"
            strokeWidth="18"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />

          {/* Track inner edge */}
          <path
            d={trackPath}
            fill="none"
            stroke="#555"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.6"
          />

          {/* Track center racing line */}
          <path
            d={trackPath}
            fill="none"
            stroke="#666"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="6 12"
            opacity="0.25"
          />

          {/* Pit lane */}
          {circuit.pitLanePath && (
            <path
              d={circuit.pitLanePath}
              fill="none"
              stroke="#444"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray="4 4"
              opacity="0.4"
            />
          )}

          {/* DRS Zones */}
          {circuit.drsZoneLines.map((drs, idx) => (
            <g key={`drs-${idx}`}>
              <line
                x1={drs.x1} y1={drs.y1}
                x2={drs.x2} y2={drs.y2}
                stroke="#00e5ff"
                strokeWidth="3"
                opacity="0.25"
                strokeLinecap="round"
              />
              <line
                x1={drs.x1} y1={drs.y1}
                x2={drs.x2} y2={drs.y2}
                stroke="#00e5ff"
                strokeWidth="1.5"
                opacity="0.5"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              {/* DRS label */}
              <text
                x={(drs.x1 + drs.x2) / 2}
                y={(drs.y1 + drs.y2) / 2 - 10}
                fill="#00e5ff"
                fontSize="8"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="middle"
                opacity="0.5"
              >
                DRS
              </text>
            </g>
          ))}

          {/* Start/Finish line */}
          <line
            x1={circuit.startFinish.x1}
            y1={circuit.startFinish.y1}
            x2={circuit.startFinish.x2}
            y2={circuit.startFinish.y2}
            stroke="#FFFFFF"
            strokeWidth="3"
            opacity="0.7"
          />
          {/* Chequered flag pattern near S/F */}
          <rect
            x={circuit.startFinish.x1 - 15}
            y={Math.min(circuit.startFinish.y1, circuit.startFinish.y2) - 12}
            width="30"
            height="10"
            rx="2"
            fill="#111"
            stroke="#555"
            strokeWidth="0.5"
            opacity="0.8"
          />
          <text
            x={circuit.startFinish.x1}
            y={Math.min(circuit.startFinish.y1, circuit.startFinish.y2) - 4}
            fill="#fff"
            fontSize="7"
            fontFamily="monospace"
            fontWeight="bold"
            textAnchor="middle"
            opacity="0.6"
          >
            S/F
          </text>

          {/* Sector markers */}
          {circuit.sectorMarkers.map((sm, idx) => (
            <g key={`sector-${idx}`}>
              <circle cx={sm.x} cy={sm.y} r="10" fill="#000" stroke="#555" strokeWidth="0.5" opacity="0.6" />
              <text
                x={sm.x}
                y={sm.y + 3}
                fill="#aaa"
                fontSize="7"
                fontFamily="monospace"
                fontWeight="bold"
                textAnchor="middle"
                opacity="0.7"
              >
                {sm.label}
              </text>
            </g>
          ))}

          {/* Corner markers */}
          {circuit.cornerMarkers.map((cm, idx) => (
            <g key={`corner-${idx}`}>
              <circle cx={cm.x} cy={cm.y} r="1.5" fill="#888" opacity="0.4" />
              <text
                x={cm.x}
                y={cm.y - 6}
                fill="#777"
                fontSize="6"
                fontFamily="monospace"
                textAnchor="middle"
                opacity="0.45"
              >
                {cm.label}
              </text>
            </g>
          ))}

          {/* Driver dots — render non-selected first, then selected on top */}
          {drivers
            .filter(d => d.driver.id !== selectedDriverId)
            .map((d) => {
              const team = teams[d.driver.teamId];
              const pos = d.trackPosition;
              return (
                <g
                  key={d.driver.id}
                  onClick={() => onSelectDriver(d)}
                  className="cursor-pointer"
                >
                  <circle cx={pos.x} cy={pos.y} r="6" fill={team.color} opacity="0.12" />
                  <circle cx={pos.x} cy={pos.y} r="4" fill={team.color} opacity="0.9" />
                  {/* Show label for top 3 */}
                  {d.position <= 3 && (
                    <g>
                      <rect
                        x={pos.x + 7} y={pos.y - 8}
                        width="26" height="13" rx="2"
                        fill="#111" stroke={team.color} strokeWidth="0.6" opacity="0.9"
                      />
                      <text
                        x={pos.x + 20} y={pos.y + 1}
                        fill={team.color}
                        fontSize="8" fontFamily="monospace" fontWeight="bold" textAnchor="middle"
                      >
                        {d.driver.shortName}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

          {/* Selected driver (rendered last = on top) */}
          {drivers
            .filter(d => d.driver.id === selectedDriverId)
            .map((d) => {
              const team = teams[d.driver.teamId];
              const pos = d.trackPosition;
              return (
                <g
                  key={d.driver.id}
                  onClick={() => onSelectDriver(d)}
                  className="cursor-pointer"
                >
                  {/* Pulse glow */}
                  <circle cx={pos.x} cy={pos.y} r="16" fill={team.color} opacity="0.1" className="animate-car-dot" />
                  <circle cx={pos.x} cy={pos.y} r="10" fill={team.color} opacity="0.2" />
                  <circle cx={pos.x} cy={pos.y} r="6" fill={team.color} stroke="#fff" strokeWidth="1.5" />
                  {/* Label */}
                  <rect
                    x={pos.x + 10} y={pos.y - 10}
                    width="36" height="16" rx="3"
                    fill={team.color} stroke="#fff" strokeWidth="0.5"
                  />
                  <text
                    x={pos.x + 28} y={pos.y + 2}
                    fill="#fff"
                    fontSize="9" fontFamily="monospace" fontWeight="bold" textAnchor="middle"
                  >
                    {d.driver.shortName}
                  </text>
                  {/* Position badge */}
                  <circle cx={pos.x + 10} cy={pos.y - 10} r="7" fill="#111" stroke={team.color} strokeWidth="1" />
                  <text
                    x={pos.x + 10} y={pos.y - 7}
                    fill="#fff"
                    fontSize="7" fontFamily="monospace" fontWeight="bold" textAnchor="middle"
                  >
                    {d.position}
                  </text>
                </g>
              );
            })}
        </svg>

        {/* Circuit name overlay */}
        <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-sm px-2.5 py-1.5 rounded-lg border border-white/5">
          <div className="text-[10px] font-[Orbitron] text-white/80 font-bold">{circuit.name}</div>
          <div className="text-[8px] text-f1-text-muted font-mono">{circuit.city}, {circuit.country}</div>
        </div>

        {/* Top drivers legend */}
        <div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1">
          {drivers.slice(0, 8).map((d) => {
            const team = teams[d.driver.teamId];
            const isSelected = d.driver.id === selectedDriverId;
            return (
              <button
                key={d.driver.id}
                onClick={() => onSelectDriver(d)}
                className={`flex items-center gap-1 px-1.5 py-0.5 rounded transition-all ${
                  isSelected ? 'bg-white/15 ring-1 ring-white/20' : 'bg-black/40 hover:bg-black/60'
                }`}
              >
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: team.color }} />
                <span className={`text-[8px] font-mono ${isSelected ? 'text-white' : 'text-white/60'}`}>
                  P{d.position} {d.driver.shortName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Lap record info */}
        <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded border border-white/5">
          <div className="text-[8px] text-f1-text-muted font-mono">LAP RECORD</div>
          <div className="text-[10px] text-purple-400 font-mono font-bold">{circuit.lapRecord.time}</div>
          <div className="text-[8px] text-f1-text-muted font-mono">{circuit.lapRecord.driver} ({circuit.lapRecord.year})</div>
        </div>
      </div>
    </div>
  );
};
