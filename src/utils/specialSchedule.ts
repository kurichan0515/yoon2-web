import type { SpecialSchedule } from '../data/specialSchedule';

/** 定休日の曜日（0=日 … 4=木） */
export const REGULAR_HOLIDAY_WEEKDAY = 4;

export type DayStatus = 'open' | 'regular-closed' | 'special-closed' | 'special-open';

/** 指定時刻の JST 日付を 'YYYY-MM-DD' で返す */
export const getJstDateString = (now: Date = new Date()): string =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now);

/** today（'YYYY-MM-DD'）が showFrom〜showUntil（両端含む）に入る最初の schedule */
export const getActiveSchedule = (
  schedules: SpecialSchedule[], today: string,
): SpecialSchedule | null =>
  schedules.find(s => s.showFrom <= today && today <= s.showUntil) ?? null;

const parseYmd = (ymd: string) => {
  const [y = 0, m = 1, d = 1] = ymd.split('-').map(Number);
  return { y, m, d };
};

const pad = (n: number) => String(n).padStart(2, '0');

export const toYmd = (y: number, m: number, d: number) => `${y}-${pad(m)}-${pad(d)}`;

/** 'YYYY-MM-DD' の曜日（タイムゾーン非依存） */
export const getWeekday = (ymd: string): number => {
  const { y, m, d } = parseYmd(ymd);
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
};

/** 日付の営業区分。臨時営業 > 臨時休業 > 木曜定休 > 営業 の優先順 */
export const getDayStatus = (schedule: SpecialSchedule, ymd: string): DayStatus => {
  const special = schedule.days.find(day => day.date === ymd);
  if (special?.type === 'open') return 'special-open';
  if (special?.type === 'closed') return 'special-closed';
  if (getWeekday(ymd) === REGULAR_HOLIDAY_WEEKDAY) return 'regular-closed';
  return 'open';
};

export interface CalendarMonth {
  year: number;
  month: number;              // 1-12
  /** 週ごとの日付（月外は null） */
  weeks: (string | null)[][];
}

export const buildCalendarMonth = (year: number, month: number): CalendarMonth => {
  const firstWeekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  const cells: (string | null)[] = Array(firstWeekday).fill(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(toYmd(year, month, d));
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (string | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return { year, month, weeks };
};

/** showFrom の月〜resumeDate の月のカレンダー */
export const getScheduleMonths = (schedule: SpecialSchedule): CalendarMonth[] => {
  const start = parseYmd(schedule.showFrom);
  const end = parseYmd(schedule.resumeDate);
  const months: CalendarMonth[] = [];
  let y = start.y;
  let m = start.m;
  while (y < end.y || (y === end.y && m <= end.m)) {
    months.push(buildCalendarMonth(y, m));
    m += 1;
    if (m > 12) { m = 1; y += 1; }
  }
  return months;
};
