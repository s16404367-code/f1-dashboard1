import React, { useState, useMemo } from 'react';
import {
  circuits,
  getCalendar,
  getHistoricalResult,
  countryFlags,
  CircuitLayout,
  HistoricalResult,
} from '../data/circuits';
import { SimMode } from '../data/simulation';
import { getRaceStatus, STATUS_STYLES, STATUS_LABELS, RaceStatus } from '../utils/raceStatus';
import {
  X,
  MapPin,
  Calendar,
  ChevronRight,
  Search,
  Zap,
  CheckCircle2,
  Clock3,
  Wifi,
} from 'lucide-react';

export interface VenueSelection {
  circuit:         CircuitLayout;
  year:            number;
  mode:            SimMode;
  gpName:          string;
  date:            string;          // "YYYY-MM-DD"
  round:           number;
  historicalResult?: HistoricalResult;
}

interface VenueSelectorProps {
  isOpen:          boolean;
  onClose:         () => void;
  onSelect:        (selection: VenueSelection) => void;
  currentCircuitId?: string;
}

const STATUS_ICONS: Record<RaceStatus, React.ReactNode> = {
  COMPLETED: <CheckCircle2 className="w-3 h-3" />,
  LIVE:      <Wifi        className="w-3 h-3" />,
  UPCOMING:  <Clock3      className="w-3 h-3" />,
};

export const VenueSelector: React.FC<VenueSelectorProps> = ({
  isOpen,
  onClose,
  onSelect,
  currentCircuitId,
}) => {
  const [selectedYear,  setSelectedYear]  = useState<number>(2026);
  const [searchQuery,   setSearchQuery]   = useState('');
  const [hoveredCircuit, setHoveredCircuit] = useState<string | null>(null);
  const [filterStatus,  setFilterStatus]  = useState<RaceStatus | 'ALL'>('ALL');

  const calendar = useMemo(() => getCalendar(selectedYear), [selectedYear]);

  // Attach status to each entry
  const calendarWithStatus = useMemo(
    () => calendar.map(e => ({ ...e, status: getRaceStatus(e.date) })),
    [calendar],
  );

  const filteredCalendar = useMemo(() => {
    let list = calendarWithStatus;
    if (filterStatus !== 'ALL') list = list.filter(e => e.status === filterStatus);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        e =>
          e.grandPrixName.toLowerCase().includes(q) ||
          circuits[e.circuitId]?.country.toLowerCase().includes(q) ||
          circuits[e.circuitId]?.city.toLowerCase().includes(q) ||
          circuits[e.circuitId]?.name.toLowerCase().includes(q),
      );
    }
    return list;
  }, [calendarWithStatus, filterStatus, searchQuery]);

  const counts = useMemo(() => ({
    COMPLETED: calendarWithStatus.filter(e => e.status === 'COMPLETED').length,
    LIVE:      calendarWithStatus.filter(e => e.status === 'LIVE').length,
    UPCOMING:  calendarWithStatus.filter(e => e.status === 'UPCOMING').length,
  }), [calendarWithStatus]);

  const handleSelect = (entry: typeof filteredCalendar[0]) => {
    const circuit = circuits[entry.circuitId];
    if (!circuit) return;

    // Auto-mode based on status
    let mode: SimMode = 'LIVE';
    if (entry.status === 'COMPLETED') mode = 'HISTORICAL';
    if (entry.status === 'UPCOMING')  mode = 'LIVE';

    const historicalResult =
      entry.status === 'COMPLETED'
        ? getHistoricalResult(entry.circuitId, selectedYear)
        : undefined;

    onSelect({
      circuit,
      year:     selectedYear,
      mode,
      gpName:   entry.grandPrixName,
      date:     entry.date,
      round:    entry.round,
      historicalResult,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4">
      <div className="glass-card rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-white/10 overflow-hidden">

        {/* ── Header ── */}
        <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-f1-red px-2.5 py-1 rounded">
              <span className="font-[Orbitron] text-sm font-black text-white">F1</span>
            </div>
            <div>
              <h2 className="font-[Orbitron] text-lg font-bold text-white">Select Grand Prix</h2>
              <p className="text-xs text-f1-text-muted">
                Mode is auto-set based on race status — completed races load real OpenF1 data
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg bg-white/5 text-f1-text-muted hover:text-white hover:bg-white/10 transition-all">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ── Controls ── */}
        <div className="px-6 py-3 border-b border-white/5 flex flex-wrap items-center gap-3 shrink-0">
          {/* Year */}
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-f1-text-muted" />
            <span className="text-xs text-f1-text-muted font-mono uppercase">Season</span>
            <div className="flex gap-1">
              {[2025, 2026].map(year => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-[Orbitron] font-bold transition-all ${
                    selectedYear === year
                      ? 'bg-f1-red text-white shadow-lg shadow-red-500/20'
                      : 'bg-white/5 text-f1-text-muted hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Status filter */}
          <div className="flex items-center gap-1">
            {(['ALL', 'COMPLETED', 'LIVE', 'UPCOMING'] as const).map(s => {
              const count = s === 'ALL' ? calendarWithStatus.length : counts[s];
              const style = s === 'ALL'
                ? { bg: 'bg-white/5', text: 'text-white/60', border: 'border-white/10' }
                : STATUS_STYLES[s as RaceStatus];
              const active = filterStatus === s;
              return (
                <button
                  key={s}
                  onClick={() => setFilterStatus(s)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-mono font-bold transition-all ${
                    active
                      ? `${style.bg} ${style.text} ${style.border}`
                      : 'bg-white/[0.02] text-white/30 border-white/[0.05] hover:bg-white/5'
                  }`}
                >
                  {s !== 'ALL' && STATUS_ICONS[s as RaceStatus]}
                  {s === 'ALL' ? 'ALL' : STATUS_LABELS[s as RaceStatus]}
                  <span className="opacity-60">({count})</span>
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="flex-1 min-w-[180px]">
            <div className="relative">
              <Search className="w-4 h-4 text-f1-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search circuits…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-f1-text-muted focus:outline-none focus:border-f1-red/50 font-mono"
              />
            </div>
          </div>
        </div>

        {/* ── Info banner ── */}
        <div className="px-6 py-2 border-b border-white/5 shrink-0">
          <div className="flex gap-4 text-[10px] font-mono">
            <span className="flex items-center gap-1.5 text-white/40">
              <CheckCircle2 className="w-3 h-3 text-white/30" />
              <span className="text-white/60 font-bold">DONE</span> = Historical · real OpenF1 lap data · Video Sync enabled
            </span>
            <span className="flex items-center gap-1.5 text-white/40">
              <Wifi className="w-3 h-3 text-f1-red" />
              <span className="text-f1-red font-bold">LIVE</span> = Live simulation
            </span>
            <span className="flex items-center gap-1.5 text-white/40">
              <Clock3 className="w-3 h-3 text-f1-cyan" />
              <span className="text-f1-cyan font-bold">UPCOMING</span> = No data yet
            </span>
          </div>
        </div>

        {/* ── Race list ── */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {filteredCalendar.map(entry => {
              const circuit = circuits[entry.circuitId];
              if (!circuit) return null;
              const status  = entry.status;
              const style   = STATUS_STYLES[status];
              const label   = STATUS_LABELS[status];
              const icon    = STATUS_ICONS[status];
              const flag    = countryFlags[circuit.countryCode] || '🏁';
              const isCurrent = currentCircuitId === entry.circuitId;
              const isHovered = hoveredCircuit === entry.circuitId;
              const hasLocal  = !!getHistoricalResult(entry.circuitId, selectedYear);

              return (
                <button
                  key={`${entry.round}-${entry.circuitId}`}
                  onClick={() => handleSelect(entry)}
                  onMouseEnter={() => setHoveredCircuit(entry.circuitId)}
                  onMouseLeave={() => setHoveredCircuit(null)}
                  className={`group text-left p-3 rounded-xl border transition-all duration-200 ${
                    isCurrent
                      ? 'bg-f1-red/10 border-f1-red/30'
                      : isHovered
                      ? 'bg-white/[0.06] border-white/15'
                      : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.06]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Round */}
                    <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center shrink-0">
                      <span className="text-xs font-[Orbitron] font-bold text-f1-text-muted">
                        R{entry.round}
                      </span>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{flag}</span>
                        <h3 className="text-sm font-semibold text-white truncate">
                          {entry.grandPrixName}
                        </h3>
                      </div>
                      <div className="flex items-center gap-2 mt-0.5">
                        <MapPin className="w-3 h-3 text-f1-text-muted shrink-0" />
                        <span className="text-[10px] text-f1-text-muted truncate">
                          {circuit.name} — {circuit.city}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-[9px] text-f1-text-muted font-mono">
                          {circuit.length} km · {circuit.laps} laps · {circuit.corners} turns
                        </span>
                        {status === 'COMPLETED' && hasLocal && (
                          <span className="text-[9px] text-f1-yellow font-mono">⭐ local data</span>
                        )}
                        {status === 'COMPLETED' && (
                          <span className="text-[9px] text-emerald-400/70 font-mono">🌐 OpenF1</span>
                        )}
                      </div>
                    </div>

                    {/* Status badge + date */}
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <span className="text-[10px] text-f1-text-muted font-mono">{entry.date}</span>

                      {/* Status pill */}
                      <div
                        className={`flex items-center gap-1 px-1.5 py-0.5 rounded-full border text-[9px] font-mono font-bold ${style.bg} ${style.text} ${style.border}`}
                      >
                        {status === 'LIVE' && <div className="w-1.5 h-1.5 rounded-full bg-f1-red animate-pulse" />}
                        {status !== 'LIVE' && icon}
                        {label}
                      </div>

                      {isCurrent && (
                        <span className="text-[8px] bg-f1-red/20 text-f1-red px-1.5 py-0.5 rounded font-mono font-bold">
                          ACTIVE
                        </span>
                      )}

                      <ChevronRight
                        className={`w-4 h-4 transition-all ${
                          isHovered ? 'text-f1-red translate-x-0.5' : 'text-f1-text-muted'
                        }`}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {filteredCalendar.length === 0 && (
            <div className="flex flex-col items-center justify-center py-12 text-f1-text-muted">
              <Search className="w-8 h-8 mb-3 opacity-30" />
              <p className="text-sm">No circuits found</p>
              <p className="text-xs mt-1">Try a different search or filter</p>
            </div>
          )}
        </div>

        {/* ── Footer ── */}
        <div className="px-6 py-3 border-t border-white/5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-f1-text-muted" />
            <span className="text-[10px] text-f1-text-muted font-mono">
              {filteredCalendar.length} races · {selectedYear} season
            </span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-white/5 text-f1-text-muted text-xs font-mono rounded-lg hover:bg-white/10 transition-all"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};
