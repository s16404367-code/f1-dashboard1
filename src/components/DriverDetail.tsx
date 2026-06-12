import React from 'react';
import { DriverRaceData, getTyreColor } from '../data/simulation';
import { teams } from '../data/teams';
import { Gauge, Fuel, Battery, Zap, Timer, TrendingUp, CircleDot } from 'lucide-react';

interface DriverDetailProps {
  driver: DriverRaceData | null;
}

const GaugeBar: React.FC<{ label: string; value: number; max: number; color: string; unit?: string; icon?: React.ReactNode }> = ({
  label, value, max, color, unit, icon
}) => {
  const pct = Math.min(100, (value / max) * 100);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {icon}
          <span className="text-[10px] text-f1-text-muted uppercase font-mono">{label}</span>
        </div>
        <span className="text-xs font-mono font-bold text-white">
          {typeof value === 'number' ? value.toFixed(value > 100 ? 0 : 1) : value}
          {unit && <span className="text-f1-text-muted ml-0.5 text-[10px]">{unit}</span>}
        </span>
      </div>
      <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
};

export const DriverDetail: React.FC<DriverDetailProps> = ({ driver }) => {
  if (!driver) {
    return (
      <div className="glass-card rounded-xl h-full flex items-center justify-center p-6">
        <div className="text-center">
          <CircleDot className="w-10 h-10 text-f1-text-muted mx-auto mb-3 opacity-30" />
          <p className="text-sm text-f1-text-muted">Select a driver to view details</p>
          <p className="text-[10px] text-f1-text-muted mt-1">Click on any driver in the leaderboard or track map</p>
        </div>
      </div>
    );
  }

  const team = teams[driver.driver.teamId];
  const telemetry = driver.telemetry;
  const tyre = driver.tyre;

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5" style={{ borderBottomColor: team.color + '30' }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold font-[Orbitron]"
              style={{ backgroundColor: team.color + '20', color: team.color }}
            >
              {driver.driver.number}
            </div>
            <div>
              <div className="text-sm font-bold text-white">{driver.driver.name}</div>
              <div className="text-[10px] text-f1-text-muted flex items-center gap-2">
                <span style={{ color: team.color }}>{team.shortName}</span>
                <span>•</span>
                <span>{team.engine}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold font-[Orbitron]" style={{ color: team.color }}>
              P{driver.position}
            </div>
            <div className="text-[10px] text-f1-text-muted">Lap {driver.lapNumber}</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Speed & Gear Display */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/[0.03] rounded-lg p-3 text-center">
            <div className="text-[10px] text-f1-text-muted mb-1 font-mono uppercase">Speed</div>
            <div className="text-xl font-bold font-mono text-white">{telemetry.speed.toFixed(0)}</div>
            <div className="text-[10px] text-f1-text-muted">km/h</div>
          </div>
          <div className="bg-white/[0.03] rounded-lg p-3 text-center">
            <div className="text-[10px] text-f1-text-muted mb-1 font-mono uppercase">RPM</div>
            <div className="text-xl font-bold font-mono text-white">{(telemetry.rpm / 1000).toFixed(1)}k</div>
            <div className="text-[10px] text-f1-text-muted">rev/min</div>
          </div>
          <div className="bg-white/[0.03] rounded-lg p-3 text-center">
            <div className="text-[10px] text-f1-text-muted mb-1 font-mono uppercase">Gear</div>
            <div className="text-xl font-bold font-mono" style={{ color: team.color }}>{telemetry.gear}</div>
            <div className="text-[10px] text-f1-text-muted">of 8</div>
          </div>
        </div>

        {/* Telemetry Gauges */}
        <div className="space-y-3">
          <GaugeBar
            label="Throttle"
            value={telemetry.throttle}
            max={100}
            color="#00d26a"
            unit="%"
            icon={<Gauge className="w-3 h-3 text-f1-green" />}
          />
          <GaugeBar
            label="Brake"
            value={telemetry.brake}
            max={100}
            color="#e10600"
            unit="%"
            icon={<div className="w-3 h-3 rounded-sm bg-f1-red/30" />}
          />
          <GaugeBar
            label="ERS Deploy"
            value={telemetry.ersDeployment}
            max={100}
            color="#00e5ff"
            unit="%"
            icon={<Zap className="w-3 h-3 text-f1-cyan" />}
          />
          <GaugeBar
            label="Battery"
            value={telemetry.batteryLevel}
            max={100}
            color="#ffc107"
            unit="%"
            icon={<Battery className="w-3 h-3 text-f1-yellow" />}
          />
          <GaugeBar
            label="Fuel"
            value={telemetry.fuelRemaining}
            max={110}
            color="#ff6b35"
            unit="kg"
            icon={<Fuel className="w-3 h-3 text-f1-orange" />}
          />
        </div>

        {/* DRS Status */}
        <div className="flex items-center gap-3 bg-white/[0.03] rounded-lg p-3">
          <div className={`px-3 py-1.5 rounded font-mono text-xs font-bold ${
            telemetry.drs === 'ENABLED'
              ? 'bg-f1-green/20 text-f1-green'
              : 'bg-white/5 text-f1-text-muted'
          }`}>
            DRS {telemetry.drs}
          </div>
          <div className="text-xs text-f1-text-muted">
            {telemetry.drs === 'ENABLED' ? 'Wing open — reduced drag' : 'Wing closed'}
          </div>
        </div>

        {/* Tyre Info */}
        <div className="bg-white/[0.03] rounded-lg p-3">
          <div className="flex items-center gap-2 mb-3">
            <div
              className="w-8 h-8 rounded-full border-3 flex items-center justify-center"
              style={{ borderColor: getTyreColor(tyre.compound), borderWidth: '3px' }}
            >
              <span className="text-xs font-bold" style={{ color: getTyreColor(tyre.compound) }}>
                {tyre.compound[0]}
              </span>
            </div>
            <div>
              <div className="text-xs font-semibold text-white">{tyre.compound} Compound</div>
              <div className="text-[10px] text-f1-text-muted">{tyre.age} laps old • {driver.pitStops} stop{driver.pitStops !== 1 ? 's' : ''}</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-[10px] text-f1-text-muted mb-1">Wear</div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${tyre.wear}%`,
                    backgroundColor: tyre.wear > 70 ? '#e10600' : tyre.wear > 40 ? '#ffc107' : '#00d26a',
                  }}
                />
              </div>
              <div className="text-xs font-mono text-right mt-0.5"
                style={{ color: tyre.wear > 70 ? '#e10600' : tyre.wear > 40 ? '#ffc107' : '#00d26a' }}>
                {tyre.wear.toFixed(0)}%
              </div>
            </div>
            <div>
              <div className="text-[10px] text-f1-text-muted mb-1">Temperature</div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, (tyre.temperature / 120) * 100)}%`,
                    backgroundColor: tyre.temperature > 105 ? '#e10600' : tyre.temperature > 90 ? '#ffc107' : '#00d26a',
                  }}
                />
              </div>
              <div className="text-xs font-mono text-right mt-0.5 text-white">{tyre.temperature.toFixed(0)}°C</div>
            </div>
          </div>
        </div>

        {/* Lap Times */}
        <div className="bg-white/[0.03] rounded-lg p-3">
          <div className="flex items-center gap-1.5 mb-2">
            <Timer className="w-3.5 h-3.5 text-f1-text-muted" />
            <span className="text-[10px] text-f1-text-muted uppercase font-mono">Lap Times</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="text-[10px] text-f1-text-muted">Last Lap</div>
              <div className="text-sm font-mono font-bold text-white">{driver.lastLapTime}</div>
            </div>
            <div>
              <div className="text-[10px] text-f1-text-muted">Best Lap</div>
              <div className="text-sm font-mono font-bold text-purple-400">{driver.bestLapTime}</div>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-3">
            <div className="text-center bg-white/[0.03] rounded p-1.5">
              <div className="text-[9px] text-f1-text-muted">S1</div>
              <div className="text-[11px] font-mono text-f1-green">{driver.sector1}</div>
            </div>
            <div className="text-center bg-white/[0.03] rounded p-1.5">
              <div className="text-[9px] text-f1-text-muted">S2</div>
              <div className="text-[11px] font-mono text-f1-yellow">{driver.sector2}</div>
            </div>
            <div className="text-center bg-white/[0.03] rounded p-1.5">
              <div className="text-[9px] text-f1-text-muted">S3</div>
              <div className="text-[11px] font-mono text-white">{driver.sector3}</div>
            </div>
          </div>
        </div>

        {/* Gap Info */}
        <div className="flex gap-2">
          <div className="flex-1 bg-white/[0.03] rounded-lg p-3">
            <div className="flex items-center gap-1 mb-1">
              <TrendingUp className="w-3 h-3 text-f1-text-muted" />
              <span className="text-[10px] text-f1-text-muted uppercase">Gap to Leader</span>
            </div>
            <div className="text-sm font-mono font-bold text-white">{driver.gapToLeader}</div>
          </div>
          <div className="flex-1 bg-white/[0.03] rounded-lg p-3">
            <div className="text-[10px] text-f1-text-muted uppercase mb-1">Interval</div>
            <div className="text-sm font-mono font-bold text-white">{driver.gapToAhead}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
