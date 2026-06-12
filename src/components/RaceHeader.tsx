import React from 'react';
import { RaceSession, RaceFlag } from '../data/simulation';
import { countryFlags } from '../data/circuits';
import { Flag, AlertTriangle, ShieldAlert, Clock, Zap, History, MapPin } from 'lucide-react';

interface RaceHeaderProps {
  session: RaceSession;
  onOpenVenueSelector: () => void;
}

const flagConfig: Record<RaceFlag, { bg: string; text: string; label: string; icon: React.ReactNode }> = {
  GREEN: { bg: 'bg-green-500/10', text: 'text-green-400', label: 'GREEN FLAG', icon: <Flag className="w-3.5 h-3.5" /> },
  YELLOW: { bg: 'bg-yellow-500/10', text: 'text-yellow-400', label: 'YELLOW FLAG', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  RED: { bg: 'bg-red-500/10', text: 'text-red-400', label: 'RED FLAG', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  SAFETY_CAR: { bg: 'bg-orange-500/10', text: 'text-orange-400', label: 'SAFETY CAR', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  VSC: { bg: 'bg-amber-500/10', text: 'text-amber-400', label: 'VIRTUAL SC', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
  CHEQUERED: { bg: 'bg-white/10', text: 'text-white', label: 'CHEQUERED', icon: <Flag className="w-3.5 h-3.5" /> },
};

export const RaceHeader: React.FC<RaceHeaderProps> = ({ session, onOpenVenueSelector }) => {
  const flag = flagConfig[session.flag];
  const cFlag = countryFlags[session.countryCode] || '🏁';

  return (
    <div className="glass-card rounded-xl px-4 py-2.5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        {/* Left: Title & Live badge */}
        <div className="flex items-center gap-3">
          <div className="bg-f1-red px-2 py-1 rounded">
            <span className="font-[Orbitron] text-sm font-black text-white tracking-tight">F1</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">{cFlag}</span>
              <h1 className="font-[Orbitron] text-sm font-bold text-white tracking-wide">
                {session.name}
              </h1>
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] text-f1-text-muted font-mono">{session.circuitName}</span>
              <span className="text-[10px] text-f1-text-muted">•</span>
              <span className="text-[10px] text-f1-text-muted font-mono">{session.year}</span>
            </div>
          </div>

          {/* Mode Badge */}
          {session.mode === 'LIVE' ? (
            <div className="flex items-center gap-1.5 bg-f1-red/10 border border-f1-red/20 px-2.5 py-1 rounded-full">
              <div className="w-2 h-2 rounded-full bg-f1-red live-badge" />
              <span className="text-[11px] font-bold text-f1-red font-mono tracking-wider">LIVE</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 bg-f1-yellow/10 border border-f1-yellow/20 px-2.5 py-1 rounded-full">
              <History className="w-3 h-3 text-f1-yellow" />
              <span className="text-[11px] font-bold text-f1-yellow font-mono tracking-wider">HISTORICAL</span>
            </div>
          )}

          {/* Change Venue Button */}
          <button
            onClick={onOpenVenueSelector}
            className="flex items-center gap-1.5 bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg transition-all border border-white/5 hover:border-white/15"
          >
            <MapPin className="w-3 h-3 text-f1-cyan" />
            <span className="text-[10px] font-mono text-f1-text-dim hover:text-white">CHANGE VENUE</span>
          </button>
        </div>

        {/* Center: Race Info */}
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-f1-text-muted" />
            <div>
              <div className="text-[10px] text-f1-text-muted font-mono">LAP</div>
              <div className="text-lg font-bold font-[Orbitron] text-white">
                {session.currentLap}
                <span className="text-f1-text-muted text-xs">/{session.totalLaps}</span>
              </div>
            </div>
          </div>

          <div className="hidden md:block w-28">
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-f1-red rounded-full transition-all duration-500"
                style={{ width: `${(session.currentLap / session.totalLaps) * 100}%` }}
              />
            </div>
            <div className="text-[9px] text-f1-text-muted font-mono text-center mt-0.5">
              {((session.currentLap / session.totalLaps) * 100).toFixed(0)}%
            </div>
          </div>

          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg ${flag.bg} ${session.flag !== 'GREEN' ? 'animate-glow' : ''}`}>
            <span className={flag.text}>{flag.icon}</span>
            <span className={`text-xs font-bold font-mono ${flag.text}`}>{flag.label}</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 bg-purple-500/10 px-3 py-1.5 rounded-lg">
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <div>
              <div className="text-[9px] text-purple-400/70 font-mono">FASTEST</div>
              <div className="text-xs font-mono font-bold text-purple-400">
                {session.fastestLap.driver} {session.fastestLap.time}
              </div>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="text-right hidden sm:block">
          <div className="text-[10px] text-f1-text-muted font-mono">ELAPSED</div>
          <div className="text-sm font-mono font-bold text-white">{session.elapsedTime}</div>
        </div>
      </div>
    </div>
  );
};
