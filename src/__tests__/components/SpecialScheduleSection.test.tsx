import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

jest.mock('../../services/analyticsService', () => ({
  trackHotpepperClick: jest.fn(),
  trackLineClick: jest.fn(),
}));

import SpecialScheduleSection from '../../components/SpecialScheduleSection';

describe('SpecialScheduleSection', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('12/5（JST）は表示される', () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-12-05T10:00:00+09:00'));
    const { container } = render(<SpecialScheduleSection />);
    expect(screen.getByRole('heading', { name: '年末年始の営業日のお知らせ' })).toBeInTheDocument();
    expect(container.querySelector('#special-schedule')).not.toBeNull();
    expect(container.querySelector('[data-date="2026-12-31"]')).toHaveClass('is-special-closed');
    expect(container.querySelector('[data-date="2026-12-24"]')).toHaveClass('is-regular-closed');
    expect(container.querySelector('[data-date="2027-01-04"]')).toHaveClass('is-open');
  });

  it('1/4 23:59（JST）は表示される', () => {
    jest.useFakeTimers().setSystemTime(new Date('2027-01-04T23:59:59+09:00'));
    const { container } = render(<SpecialScheduleSection />);
    expect(container.querySelector('#special-schedule')).not.toBeNull();
  });

  it('1/5 0:00（JST）は表示されない', () => {
    jest.useFakeTimers().setSystemTime(new Date('2027-01-05T00:00:00+09:00'));
    const { container } = render(<SpecialScheduleSection />);
    expect(container.querySelector('#special-schedule')).toBeNull();
  });

  it('11/30（JST）は表示されない', () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-11-30T23:59:59+09:00'));
    const { container } = render(<SpecialScheduleSection />);
    expect(container.querySelector('#special-schedule')).toBeNull();
  });
});
