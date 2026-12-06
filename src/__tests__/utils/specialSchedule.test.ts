import { SPECIAL_SCHEDULES, type SpecialSchedule } from '../../data/specialSchedule';
import {
  getActiveSchedule, getDayStatus, getJstDateString, getScheduleMonths,
} from '../../utils/specialSchedule';

const newYear = SPECIAL_SCHEDULES.find(s => s.id === 'newyear-2026')!;

describe('getJstDateString', () => {
  it('UTC 15:00 は JST の翌日になる', () => {
    expect(getJstDateString(new Date('2027-01-04T14:59:59Z'))).toBe('2027-01-04');
    expect(getJstDateString(new Date('2027-01-04T15:00:00Z'))).toBe('2027-01-05');
  });
});

describe('getActiveSchedule（表示期間・JST 基準）', () => {
  it.each([
    ['2026-11-30', false],
    ['2026-12-01', true],
    ['2027-01-04', true],
    ['2027-01-05', false],
  ])('%s → 表示 %s', (today, shown) => {
    expect(getActiveSchedule(SPECIAL_SCHEDULES, today) !== null).toBe(shown);
  });
});

describe('getDayStatus（カレンダー判定）', () => {
  it.each([
    ['2026-12-24', 'regular-closed'],
    ['2026-12-30', 'open'],
    ['2026-12-31', 'special-closed'],
    ['2027-01-03', 'special-closed'],
    ['2027-01-04', 'open'],
  ])('%s → %s', (date, status) => {
    expect(getDayStatus(newYear, date)).toBe(status);
  });

  it("type:'open' は木曜でも営業扱い（定休日より優先）", () => {
    const withOpen: SpecialSchedule = {
      ...newYear,
      days: [...newYear.days, { date: '2026-12-10', type: 'open' }],
    };
    expect(getDayStatus(withOpen, '2026-12-10')).toBe('special-open');
    expect(getDayStatus(newYear, '2026-12-10')).toBe('regular-closed');
  });

  it('12月の木曜臨時営業（12/3・12/17）は営業扱い', () => {
    expect(getDayStatus(newYear, '2026-12-03')).toBe('special-open');
    expect(getDayStatus(newYear, '2026-12-17')).toBe('special-open');
  });
});

describe('getScheduleMonths', () => {
  it('showFrom の月〜resumeDate の月の2か月分', () => {
    const months = getScheduleMonths(newYear);
    expect(months.map(m => `${m.year}-${m.month}`)).toEqual(['2026-12', '2027-1']);
    // 2026-12-01 は火曜
    expect(months[0].weeks[0][2]).toBe('2026-12-01');
    expect(months[0].weeks.flat().filter(Boolean)).toHaveLength(31);
  });
});
