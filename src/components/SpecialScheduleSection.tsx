'use client';

import React, { useEffect, useState } from 'react';
import appConfig from '../config/appConfig';
import { HOTPEPPER_URL } from '../data/menuData';
import { SPECIAL_SCHEDULES, type SpecialSchedule } from '../data/specialSchedule';
import { trackHotpepperClick, trackLineClick } from '../services/analyticsService';
import {
  getActiveSchedule, getDayStatus, getJstDateString, getScheduleMonths, type DayStatus,
} from '../utils/specialSchedule';
import './SpecialScheduleSection.css';

const WEEKDAYS = ['日', '月', '火', '水', '木', '金', '土'];

const STATUS_LABEL: Record<DayStatus, string> = {
  'open': '',
  'regular-closed': '休',
  'special-closed': '休',
  'special-open': '営',
};

const STATUS_DESCRIPTION: Record<DayStatus, string> = {
  'open': '営業',
  'regular-closed': '定休日',
  'special-closed': '休業日',
  'special-open': '臨時営業',
};

/**
 * JST の今日に表示期間中の特別営業日スケジュールを返す。
 * 初回描画（SSG/ハイドレーション）では null → マウント後に判定する。
 */
export const useActiveSpecialSchedule = (
  schedules: SpecialSchedule[] = SPECIAL_SCHEDULES,
): SpecialSchedule | null => {
  const [active, setActive] = useState<SpecialSchedule | null>(null);
  useEffect(() => {
    setActive(getActiveSchedule(schedules, getJstDateString(new Date())));
  }, [schedules]);
  return active;
};

interface SpecialScheduleSectionProps {
  /** light: トップページ / dark: /sns */
  variant?: 'light' | 'dark';
  schedules?: SpecialSchedule[];
}

const SpecialScheduleSection: React.FC<SpecialScheduleSectionProps> = ({
  variant = 'light',
  schedules = SPECIAL_SCHEDULES,
}) => {
  const schedule = useActiveSpecialSchedule(schedules);
  if (!schedule) return null;

  const months = getScheduleMonths(schedule);
  const hasSpecialOpen = schedule.days.some(d => d.type === 'open');
  const lineUrl = appConfig.shop.lineUrl;
  const isDark = variant === 'dark';

  return (
    <section
      id="special-schedule"
      className={`special-schedule special-schedule--${variant}`}
      aria-labelledby="special-schedule-title"
    >
      <div className={isDark ? 'special-schedule-inner' : 'container'}>
        <div className="special-schedule-card">
          <div className="special-schedule-header">
            <span className="section-label special-schedule-label">Information</span>
            <h2 id="special-schedule-title" className="special-schedule-title">{schedule.title}</h2>
          </div>

          <ul className="special-schedule-messages">
            {schedule.messages.map(msg => <li key={msg}>{msg}</li>)}
            <li>ご予約はホットペッパービューティー・公式LINEから</li>
          </ul>

          <div className="special-schedule-calendars">
            {months.map(({ year, month, weeks }) => (
              <table key={`${year}-${month}`} className="special-schedule-calendar">
                <caption>{year}年{month}月</caption>
                <thead>
                  <tr>
                    {WEEKDAYS.map((w, i) => (
                      <th key={w} scope="col" className={i === 0 ? 'is-sun' : i === 6 ? 'is-sat' : undefined}>{w}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {weeks.map((week, wi) => (
                    <tr key={wi}>
                      {week.map((ymd, di) => {
                        if (!ymd) return <td key={di} className="is-empty" />;
                        const status = getDayStatus(schedule, ymd);
                        const day = Number(ymd.slice(8));
                        return (
                          <td key={ymd} className={`is-${status}`} data-date={ymd}
                            aria-label={`${month}月${day}日 ${STATUS_DESCRIPTION[status]}`}>
                            <span className="special-schedule-day" aria-hidden="true">{day}</span>
                            {STATUS_LABEL[status] && (
                              <span className="special-schedule-mark" aria-hidden="true">{STATUS_LABEL[status]}</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            ))}
          </div>

          <ul className="special-schedule-legend">
            <li><span className="legend-swatch is-special-closed" aria-hidden="true" />休業日</li>
            <li><span className="legend-swatch is-regular-closed" aria-hidden="true" />定休日（木曜）</li>
            {hasSpecialOpen && (
              <li><span className="legend-swatch is-special-open" aria-hidden="true" />臨時営業</li>
            )}
          </ul>

          <div className="special-schedule-actions">
            <a href={HOTPEPPER_URL} target="_blank" rel="noopener noreferrer"
              className="special-schedule-btn special-schedule-btn--hpb"
              onClick={() => trackHotpepperClick('SpecialSchedule')}>
              ホットペッパーで予約
              <span className="visually-hidden">（新しいウィンドウで開きます）</span>
            </a>
            <a href={lineUrl} target="_blank" rel="noopener noreferrer"
              className="special-schedule-btn special-schedule-btn--line"
              onClick={() => trackLineClick('SpecialSchedule')}>
              LINEで予約
              <span className="visually-hidden">（新しいウィンドウで開きます）</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SpecialScheduleSection;
