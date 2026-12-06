/**
 * 年末年始・GW・お盆などの特別営業日データ。
 * 通常の木曜定休は days に入れない（カレンダー描画時に「木曜＝定休」として扱う）。
 * 来年以降はこの配列に追加するだけで表示・構造化データに反映される。
 */
export interface SpecialDay {
  date: string;               // 'YYYY-MM-DD'
  type: 'closed' | 'open';    // closed=臨時休業 / open=臨時営業（定休日に営業）
  note?: string;
}

export interface SpecialSchedule {
  id: string;
  title: string;
  showFrom: string;           // 表示開始日（この日を含む）
  showUntil: string;          // 表示終了日（この日を含む）
  resumeDate: string;         // 通常営業の再開日
  messages: string[];         // 箇条書きに出す文言
  days: SpecialDay[];
}

export const SPECIAL_SCHEDULES: SpecialSchedule[] = [
  {
    id: 'newyear-2026',
    title: '年末年始の営業日のお知らせ',
    showFrom: '2026-12-01',
    showUntil: '2027-01-04',
    resumeDate: '2027-01-04',
    messages: [
      '12/30（水）まで通常営業いたします',
      '12/31（木）〜1/3（日）は休業いたします',
      '1/4（月）から通常営業いたします（10:00〜20:00・木曜定休）',
    ],
    // 木曜の臨時営業（HPB 予約カレンダーで確認）。カレンダーで定休日と誤表示しないために入れる
    days: [
      { date: '2026-12-03', type: 'open', note: '臨時営業（GBP 告知済み）' },
      { date: '2026-12-17', type: 'open', note: '臨時営業（開始枠 10:00〜17:00）' },
      { date: '2026-12-31', type: 'closed' },
      { date: '2027-01-01', type: 'closed' },
      { date: '2027-01-02', type: 'closed' },
      { date: '2027-01-03', type: 'closed' },
    ],
  },
];
