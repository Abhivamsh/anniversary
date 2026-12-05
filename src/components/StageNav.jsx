import React from 'react';
import { HeartIcon, PauseIcon, PlayIcon, ReplayIcon } from './Icons';

const NAV_ITEMS = [
  { id: 'stage-intro', label: 'Intro' },
  { id: 'stage-title', label: 'Title' },
  { id: 'stage-garland', label: 'Garland' },
  { id: 'stage-memories', label: 'Our Memories' },
  { id: 'stage-letter', label: 'Letter' },
  { id: 'stage-counter', label: 'Counter' },
  { id: 'stage-finale', label: 'Finale' },
];

/**
 * Sticky mobile-first navigation bar for the 7 sections, Auto Tour toggle, and Replay.
 */
export function StageNav({
  activeStage,
  autoTourActive,
  onToggleAutoTour,
  onNavigate,
  onReplay,
}) {
  return (
    <header className="stage-header">
      <div className="stage-header-inner">
        {/* Brand */}
        <button
          type="button"
          className="stage-brand"
          onClick={() => onNavigate('stage-title')}
        >
          <span style={{ color: '#ff4d8d', display: 'inline-flex' }}>
            <HeartIcon size={16} />
          </span>
          <span>25th Anniversary</span>
        </button>

        {/* 7 Section Pills */}
        <nav aria-label="Anniversary sections" className="stage-nav-pills">
          {NAV_ITEMS.map((item) => {
            const isActive = activeStage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'location' : undefined}
                style={{
                  padding: '0.34rem 0.72rem',
                  borderRadius: '999px',
                  border: isActive
                    ? '1px solid #f7de8a'
                    : '1px solid rgba(212, 175, 55, 0.22)',
                  background: isActive ? 'rgba(212, 175, 55, 0.22)' : 'transparent',
                  color: isActive ? '#f7de8a' : 'rgba(255, 248, 238, 0.85)',
                  fontSize: '0.78rem',
                  fontWeight: isActive ? 600 : 400,
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                  transition: 'all 0.2s ease',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Auto Tour & Replay Controls */}
        <div className="stage-header-actions">
          <button
            type="button"
            onClick={onToggleAutoTour}
            title={autoTourActive ? 'Pause Auto Tour' : 'Start Auto Tour'}
            style={{
              padding: '0.36rem 0.74rem',
              borderRadius: '999px',
              border: '1px solid rgba(255, 158, 194, 0.5)',
              background: autoTourActive
                ? 'rgba(255, 77, 141, 0.28)'
                : 'rgba(255, 77, 141, 0.1)',
              color: '#ffd6e6',
              fontSize: '0.74rem',
              fontWeight: 500,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.32rem',
              whiteSpace: 'nowrap',
            }}
          >
            {autoTourActive ? <PauseIcon size={12} /> : <PlayIcon size={12} />}
            <span>{autoTourActive ? 'Pause Tour' : 'Auto Tour'}</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            aria-label="Replay from Intro"
            title="Replay"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '1px solid rgba(212, 175, 55, 0.45)',
              background: 'rgba(212, 175, 55, 0.12)',
              color: '#f7de8a',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ReplayIcon size={14} />
          </button>
        </div>
      </div>

      <style>{`
        .stage-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 80;
          padding: 0.55rem 0.85rem;
          background: rgba(14, 2, 7, 0.84);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(212, 175, 55, 0.28);
        }

        .stage-header-inner {
          max-width: 1160px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 0.45rem 0.75rem;
        }

        .stage-brand {
          background: none;
          border: none;
          padding: 0;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          color: #f7de8a;
          font-family: var(--font-display);
          font-size: 0.86rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          white-space: nowrap;
        }

        .stage-header-actions {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          flex-shrink: 0;
        }

        .stage-nav-pills {
          order: 3;
          width: 100%;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          overflow-x: auto;
          scrollbar-width: none;
          -ms-overflow-style: none;
          padding: 0.15rem 0;
        }

        .stage-nav-pills::-webkit-scrollbar {
          display: none;
        }

        @media (min-width: 820px) {
          .stage-header {
            padding: 0.65rem 1rem;
          }
          .stage-header-inner {
            flex-wrap: nowrap;
          }
          .stage-nav-pills {
            order: 0;
            width: auto;
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </header>
  );
}
