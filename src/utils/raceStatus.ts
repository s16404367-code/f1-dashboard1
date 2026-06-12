export type RaceStatus = 'COMPLETED' | 'LIVE' | 'UPCOMING';

/**
 * Determine race status based on the race date string (YYYY-MM-DD).
 * - LIVE:      race day is today (calendar day match)
 * - COMPLETED: race day is in the past
 * - UPCOMING:  race day is in the future
 */
export function getRaceStatus(dateStr: string): RaceStatus {
  const now = new Date();
  const [y, mo, d] = dateStr.split('-').map(Number);
  const raceDayStart = new Date(y, mo - 1, d, 0, 0, 0, 0);
  const raceDayEnd   = new Date(y, mo - 1, d, 23, 59, 59, 999);

  if (now >= raceDayStart && now <= raceDayEnd) return 'LIVE';
  if (now > raceDayEnd) return 'COMPLETED';
  return 'UPCOMING';
}

export const STATUS_STYLES: Record<RaceStatus, { bg: string; text: string; border: string; dot?: boolean }> = {
  COMPLETED: { bg: 'bg-white/5',       text: 'text-white/40',   border: 'border-white/10' },
  LIVE:      { bg: 'bg-f1-red/20',     text: 'text-f1-red',     border: 'border-f1-red/40',    dot: true },
  UPCOMING:  { bg: 'bg-f1-cyan/10',    text: 'text-f1-cyan',    border: 'border-f1-cyan/30' },
};

export const STATUS_LABELS: Record<RaceStatus, string> = {
  COMPLETED: 'DONE',
  LIVE:      'LIVE',
  UPCOMING:  'UPCOMING',
};
