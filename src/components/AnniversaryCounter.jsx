import React, { useEffect, useState } from 'react';
import { OrnamentalDivider } from './Decorations';

const IST_OFFSET_MS = 330 * 60 * 1000; // UTC+05:30 (Indian Standard Time)
const ONE_HOUR_MS = 60 * 60 * 1000;

/**
 * Calculates calendar-aware elapsed Years, Months, Days, and Hours
 * starting from December 7, 2001 at 00:00:00 IST (UTC+05:30).
 */
export function calculateElapsedIST(
  weddingYear = 2001,
  weddingMonthIndex = 11,
  weddingDay = 7,
  nowMs = Date.now()
) {
  const istNow = new Date(nowMs + IST_OFFSET_MS);
  const curYear = istNow.getUTCFullYear();
  const curMonth = istNow.getUTCMonth();
  const curDay = istNow.getUTCDate();
  const curHour = istNow.getUTCHours();

  // Compare against wedding midnight in IST
  const weddingStartMs = Date.UTC(weddingYear, weddingMonthIndex, weddingDay, 0, 0, 0);
  if (istNow.getTime() < weddingStartMs) {
    return { years: 0, months: 0, days: 0, hours: 0 };
  }

  let years = curYear - weddingYear;
  let months = curMonth - weddingMonthIndex;
  let days = curDay - weddingDay;
  let hours = curHour;

  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  if (days < 0) {
    // Days in the previous IST calendar month (handles 28/29/30/31 & leap years)
    const prevMonthDays = new Date(Date.UTC(curYear, curMonth, 0)).getUTCDate();
    days += prevMonthDays;
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours: Math.max(0, hours),
  };
}

/**
 * Section 6: 25 Years Together — Live elapsed-time counter (Years, Months, Days, Hours)
 * in Indian Standard Time (IST), updating every hour.
 */
export function AnniversaryCounter({
  counterData,
  weddingYear = 2001,
  weddingMonthIndex = 11,
  weddingDay = 7,
}) {
  const [elapsed, setElapsed] = useState(() =>
    calculateElapsedIST(weddingYear, weddingMonthIndex, weddingDay)
  );

  useEffect(() => {
    const update = () => {
      setElapsed(calculateElapsedIST(weddingYear, weddingMonthIndex, weddingDay));
    };

    update();

    // Align first update to the next exact IST hour boundary, then update every hour
    const istNowMs = Date.now() + IST_OFFSET_MS;
    const msUntilNextHour = ONE_HOUR_MS - (istNowMs % ONE_HOUR_MS);

    let hourlyInterval = null;
    const alignTimeout = window.setTimeout(() => {
      update();
      hourlyInterval = window.setInterval(update, ONE_HOUR_MS);
    }, msUntilNextHour);

    return () => {
      window.clearTimeout(alignTimeout);
      if (hourlyInterval) window.clearInterval(hourlyInterval);
    };
  }, [weddingYear, weddingMonthIndex, weddingDay]);

  const units = [
    { label: 'Years', short: 'Y', value: elapsed.years },
    { label: 'Months', short: 'M', value: elapsed.months },
    { label: 'Days', short: 'D', value: elapsed.days },
    { label: 'Hours', short: 'H', value: elapsed.hours },
  ];

  return (
    <section
      id="stage-counter"
      className="stage-section theme-maroon-gold"
      aria-label="25 Years Together"
    >
      <div className="stage-inner" style={{ textAlign: 'center', maxWidth: '840px' }}>
        <h2 className="section-heading">{counterData.heading}</h2>
        <p className="section-subtitle">{counterData.subtitle}</p>

        <OrnamentalDivider compact />

        <div className="elapsed-counter-grid">
          {units.map((unit) => (
            <div
              key={unit.label}
              className="ornate-card elapsed-counter-box"
            >
              <div
                className="gold-shimmer-text"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.2rem, 5vw, 3.25rem)',
                  fontWeight: 700,
                  lineHeight: 1.05,
                }}
              >
                {String(unit.value).padStart(2, '0')}
              </div>
              <div
                style={{
                  fontSize: '0.82rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#ff9ec2',
                  fontWeight: 600,
                }}
              >
                {unit.label}
              </div>
            </div>
          ))}
        </div>

        <p
          style={{
            margin: '1.5rem auto 0',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.18rem, 2.5vw, 1.42rem)',
            color: '#f7de8a',
          }}
        >
          {counterData.closingText}
        </p>
      </div>

      <style>{`
        .elapsed-counter-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 1rem;
          max-width: 760px;
          margin: 1.85rem auto 0;
        }

        .elapsed-counter-box {
          padding: 1.5rem 0.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
        }

        @media (max-width: 640px) {
          .elapsed-counter-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            gap: 0.85rem;
          }
        }
      `}</style>
    </section>
  );
}
