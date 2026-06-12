import React from 'react';
import { WeatherData } from '../data/simulation';
import { Cloud, Droplets, Wind, Thermometer, Sun, CloudRain, CloudLightning } from 'lucide-react';

interface WeatherPanelProps {
  weather: WeatherData;
}

const conditionConfig: Record<string, { icon: React.ReactNode; label: string; color: string }> = {
  CLEAR: { icon: <Sun className="w-5 h-5" />, label: 'Clear', color: '#FFD700' },
  CLOUDY: { icon: <Cloud className="w-5 h-5" />, label: 'Cloudy', color: '#A0A0A0' },
  OVERCAST: { icon: <Cloud className="w-5 h-5" />, label: 'Overcast', color: '#808080' },
  LIGHT_RAIN: { icon: <CloudRain className="w-5 h-5" />, label: 'Light Rain', color: '#64B5F6' },
  HEAVY_RAIN: { icon: <CloudLightning className="w-5 h-5" />, label: 'Heavy Rain', color: '#1E88E5' },
};

export const WeatherPanel: React.FC<WeatherPanelProps> = ({ weather }) => {
  const condition = conditionConfig[weather.condition] || conditionConfig.CLEAR;

  return (
    <div className="glass-card rounded-xl overflow-hidden h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-white/5 flex items-center gap-2">
        <div className="w-1 h-5 bg-f1-blue rounded-full" />
        <h2 className="font-[Orbitron] text-sm font-bold tracking-wider text-white uppercase">
          Weather
        </h2>
      </div>

      <div className="p-4 space-y-4">
        {/* Main condition */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/5" style={{ color: condition.color }}>
              {condition.icon}
            </div>
            <div>
              <div className="text-sm font-semibold text-white">{condition.label}</div>
              <div className="text-[10px] text-f1-text-muted font-mono">Monte Carlo</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold font-mono text-white">{weather.airTemp.toFixed(1)}°</div>
            <div className="text-[10px] text-f1-text-muted">Air Temp</div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/[0.03] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Thermometer className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-[10px] text-f1-text-muted uppercase">Track Temp</span>
            </div>
            <div className="text-lg font-bold font-mono text-white">{weather.trackTemp.toFixed(1)}°C</div>
          </div>

          <div className="bg-white/[0.03] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Droplets className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] text-f1-text-muted uppercase">Humidity</span>
            </div>
            <div className="text-lg font-bold font-mono text-white">{weather.humidity.toFixed(0)}%</div>
          </div>

          <div className="bg-white/[0.03] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Wind className="w-3.5 h-3.5 text-teal-400" />
              <span className="text-[10px] text-f1-text-muted uppercase">Wind</span>
            </div>
            <div className="text-lg font-bold font-mono text-white">
              {weather.windSpeed.toFixed(1)}
              <span className="text-xs text-f1-text-muted ml-1">km/h {weather.windDirection}</span>
            </div>
          </div>

          <div className="bg-white/[0.03] rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <CloudRain className="w-3.5 h-3.5 text-indigo-400" />
              <span className="text-[10px] text-f1-text-muted uppercase">Rain Chance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-lg font-bold font-mono text-white">{weather.rainChance.toFixed(0)}%</div>
              <div className="flex-1 bg-white/5 rounded-full h-1.5">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${weather.rainChance}%`,
                    backgroundColor: weather.rainChance > 60 ? '#1E88E5' : weather.rainChance > 30 ? '#FFD700' : '#00d26a',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
