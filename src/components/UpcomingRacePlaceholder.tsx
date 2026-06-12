import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Flag, Zap } from 'lucide-react';
import { CircuitLayout } from '../data/circuits';
import { countryFlags } from '../data/circuits';

interface UpcomingRacePlaceholderProps {
  gpName:    string;
  date:      string;          // "YYYY-MM-DD"
  circuit:   CircuitLayout;
  year:      number;
  round:     number;
}

function getCountdown(dateStr: string): { days: number; hours: number; mins: number; secs: number } {
  const raceMs = new Date(dateStr + 'T13:00:00').getTime(); // assume 13:00 UTC
  const now    = Date.now();
  const diff   = Math.max(0, raceMs - now);
  const days   = Math.floor(diff / 86_400_000);
  const hours  = Math.floor((diff % 86_400_000) / 3_600_000);
  const mins   = Math.floor((diff % 3_600_000) / 60_000);
  const secs   = Math.floor((diff % 60_000) / 1_000);
  return { days, hours, mins, secs };
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00');
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

export const UpcomingRacePlaceholder: React.FC<UpcomingRacePlaceholderProps> = ({
  gpName, date, circuit, year, round,
}) => {
  const [cd, setCd] = useState(getCountdown(date));

  useEffect(() => {
    const id = setInterval(() => setCd(getCountdown(date)), 1000);
    return () => clearInterval(id);
  }, [date]);

  const flag = countryFlags[circuit.countryCode] || '🏁';

  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] p-8 text-center gap-6">
      {/* Race badge */}
      <div className="flex items-center gap-3">
        <div className="bg-f1-red px-3 py-1.5 rounded">
          <span className="font-[Orbitron] text-lg font-black text-white">F1</span>
        </div>
        <div className="bg-f1-cyan/10 border border-f1-cyan/30 px-3 py-1 rounded-full flex items-center gap-2">
          <Calendar className="w-3.5 h-3.5 text-f1-cyan" />
          <span className="text-xs font-mono font-bold text-f1-cyan tracking-wider">UPCOMING RACE</span>
        </div>
      </div>

      {/* GP Name */}
      <div>
        <div className="text-4xl mb-2">{flag}</div>
        <h2 className="font-[Orbitron] text-2xl font-black text-white mb-1">
          {gpName}
        </h2>
        <p className="text-sm text-white/50 font-mono">
          Round {round} · {year} FIA Formula 1 World Championship
        </p>
      </div>

      {/* Countdown */}
      <div className="flex items-center gap-4">
        {[
          { val: cd.days,  label: 'DAYS' },
          { val: cd.hours, label: 'HRS'  },
          { val: cd.mins,  label: 'MINS' },
          { val: cd.secs,  label: 'SECS' },
        ].map(({ val, label }) => (
          <div key={label} className="flex flex-col items-center glass-card rounded-xl px-4 py-3 min-w-[72px]">
            <span className="font-[Orbitron] text-3xl font-black text-white tabular-nums">
              {String(val).padStart(2, '0')}
            </span>
            <span className="text-[9px] font-mono text-white/40 mt-1 tracking-widest">{label}</span>
          </div>
        ))}
      </div>

      {/* Circuit info */}
      <div className="glass-card rounded-xl px-6 py-4 flex flex-col gap-2 w-full max-w-md">
        <div className="flex items-center gap-2 text-sm text-white/70">
          <MapPin className="w-4 h-4 text-f1-red" />
          <span>{circuit.name}</span>
          <span className="text-white/30">—</span>
          <span className="text-white/50">{circuit.city}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-white/70">
          <Clock className="w-4 h-4 text-f1-cyan" />
          <span>{formatDate(date)}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-white/40 font-mono mt-1">
          <span>{circuit.laps} laps</span>
          <span>·</span>
          <span>{circuit.length} km per lap</span>
          <span>·</span>
          <span>{circuit.corners} corners</span>
          <span>·</span>
          <span>{circuit.drsZones} DRS zones</span>
        </div>
      </div>

      {/* No data note */}
      <div className="flex items-start gap-2 bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 max-w-md text-left">
        <Zap className="w-4 h-4 text-f1-text-muted mt-0.5 shrink-0" />
        <div className="text-[11px] text-white/40 leading-relaxed">
          <span className="text-white/70 font-semibold">Race data unavailable.</span>{' '}
          Once this race is completed, the dashboard will automatically load real lap-by-lap data from OpenF1 
          and enable the Video Sync replay timeline.
        </div>
      </div>

      {/* Lap record */}
      <div className="text-[11px] text-white/30 font-mono">
        <Flag className="w-3 h-3 inline mr-1" />
        Lap record: {circuit.lapRecord.time} — {circuit.lapRecord.driver} ({circuit.lapRecord.year})
      </div>
    </div>
  );
};
