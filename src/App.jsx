import React, { useCallback, useEffect, useState } from 'react';
import { anniversaryData } from './data/anniversaryData';
import { DigitalIntro } from './components/DigitalIntro';
import { AnniversaryTitle } from './components/AnniversaryTitle';
import { MandapamCeremonyAnimation } from './components/MandapamCeremonyAnimation';
import { HeartCollage } from './components/HeartCollage';
import { LoveMessage } from './components/LoveMessage';
import { AnniversaryCounter } from './components/AnniversaryCounter';
import { FinalCelebration } from './components/FinalCelebration';
import { MusicPlayer } from './components/MusicPlayer';
import { StageNav } from './components/StageNav';
import { LightboxModal } from './components/LightboxModal';
import { soundEngine } from './utils/soundEngine';

const STAGE_ORDER = [
  'stage-intro',
  'stage-title',
  'stage-garland',
  'stage-memories',
  'stage-letter',
  'stage-counter',
  'stage-finale',
];

export default function App() {
  const [activeStage, setActiveStage] = useState('stage-intro');
  const [replayKey, setReplayKey] = useState(0);
  const [playMusicTrigger, setPlayMusicTrigger] = useState(0);
  const [autoTourActive, setAutoTourActive] = useState(false);

  const [lightboxState, setLightboxState] = useState({
    item: null,
    photoIndex: null,
  });

  useEffect(() => {
    document.title = anniversaryData.headings.browserTitle;
  }, []);

  // Track which of the 7 sections is currently in view while scrolling
  useEffect(() => {
    const sections = STAGE_ORDER.map((id) => document.getElementById(id)).filter(Boolean);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveStage(visible[0].target.id);
        }
      },
      { threshold: [0.25, 0.55] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToStage = useCallback((stageId) => {
    const el = document.getElementById(stageId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveStage(stageId);
    }
  }, []);

  // Guided Auto Tour stepping through the 7 sections
  useEffect(() => {
    if (!autoTourActive) return undefined;

    const timer = window.setInterval(() => {
      setActiveStage((curr) => {
        const idx = STAGE_ORDER.indexOf(curr);
        const nextIdx = idx + 1;
        if (nextIdx >= STAGE_ORDER.length) {
          setAutoTourActive(false);
          return curr;
        }
        const nextId = STAGE_ORDER[nextIdx];
        const el = document.getElementById(nextId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return nextId;
      });
    }, 6500);

    return () => window.clearInterval(timer);
  }, [autoTourActive]);

  const handleStartExperience = useCallback(() => {
    setPlayMusicTrigger((n) => n + 1);
  }, []);

  const handleIntroComplete = useCallback(() => {
    scrollToStage('stage-title');
  }, [scrollToStage]);

  const handleSkipIntro = useCallback(() => {
    soundEngine.playSoftClick();
    scrollToStage('stage-title');
  }, [scrollToStage]);

  const handleReplay = useCallback(() => {
    soundEngine.playSoftClick();
    setAutoTourActive(false);
    setReplayKey((k) => k + 1);
    scrollToStage('stage-intro');
  }, [scrollToStage]);

  const openLightbox = useCallback((item, photoIndex = null) => {
    soundEngine.playSoftClick();
    setLightboxState({ item, photoIndex });
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxState({ item: null, photoIndex: null });
  }, []);

  const stepLightbox = useCallback((delta) => {
    setLightboxState((prev) => {
      if (prev.photoIndex === null) return prev;
      const photos = anniversaryData.memoriesSection.photos;
      const nextIdx = (prev.photoIndex + delta + photos.length) % photos.length;
      return {
        item: photos[nextIdx],
        photoIndex: nextIdx,
      };
    });
  }, []);

  return (
    <div className="app-shell">
      <StageNav
        activeStage={activeStage}
        autoTourActive={autoTourActive}
        onToggleAutoTour={() => setAutoTourActive((a) => !a)}
        onNavigate={(id) => {
          setAutoTourActive(false);
          soundEngine.playSoftClick();
          scrollToStage(id);
        }}
        onReplay={handleReplay}
      />

      <main>
        {/* 1. Intro */}
        <DigitalIntro
          parentsTitle={anniversaryData.parents.coupleTitle}
          introText={anniversaryData.intro}
          onStartExperience={handleStartExperience}
          onIntroComplete={handleIntroComplete}
          onSkipIntro={handleSkipIntro}
          replayKey={replayKey}
        />

        {/* 2. Title */}
        <AnniversaryTitle
          headings={anniversaryData.headings}
          parents={anniversaryData.parents}
          onContinue={() => {
            soundEngine.playSoftClick();
            scrollToStage('stage-garland');
          }}
        />

        {/* 3. Garland Exchange */}
        <MandapamCeremonyAnimation
          ceremonyData={anniversaryData.garlandCeremony}
          parentsTitle={anniversaryData.parents.coupleTitle}
          onContinue={() => {
            soundEngine.playSoftClick();
            scrollToStage('stage-memories');
          }}
        />

        {/* 4. Our Memories (Heart of Our Family) */}
        <HeartCollage
          memoriesData={anniversaryData.memoriesSection}
          onOpenImage={(item, idx) => openLightbox(item, idx)}
        />

        {/* 5. Letter */}
        <LoveMessage letterData={anniversaryData.familyLetter} />

        {/* 6. Counter */}
        <AnniversaryCounter
          counterData={anniversaryData.counterSection}
          weddingYear={anniversaryData.weddingYear}
          weddingMonthIndex={anniversaryData.weddingMonthIndex}
          weddingDay={anniversaryData.weddingDay}
        />

        {/* 7. Finale */}
        <FinalCelebration
          finaleData={anniversaryData.finalCelebration}
          parents={anniversaryData.parents}
          finalPhotoSrc={anniversaryData.assets.finalPhoto}
          onOpenImage={(item) => openLightbox(item, null)}
          onReplay={handleReplay}
        />
      </main>

      {/* Simple Footer */}
      <footer
        style={{
          background: '#190208',
          borderTop: '1px solid rgba(212, 175, 55, 0.28)',
          textAlign: 'center',
          padding: '1.75rem 1rem 5.5rem',
        }}
      >
        <p
          style={{
            margin: '0 0 0.35rem',
            fontFamily: 'var(--font-serif)',
            fontSize: '1.15rem',
            color: '#f7de8a',
          }}
        >
          {anniversaryData.footer.message}
        </p>
        <p
          style={{
            margin: 0,
            fontSize: '0.82rem',
            color: 'rgba(255, 245, 232, 0.7)',
          }}
        >
          {anniversaryData.footer.subtext}
        </p>
      </footer>

      {/* Persistent Background Music Controls */}
      <MusicPlayer
        musicConfig={anniversaryData.musicConfig}
        externalPlayTrigger={playMusicTrigger}
      />

      {/* Lightbox Photo Viewer */}
      <LightboxModal
        item={lightboxState.item}
        index={lightboxState.photoIndex}
        total={anniversaryData.memoriesSection.photos.length}
        hasMultiple={lightboxState.photoIndex !== null}
        onClose={closeLightbox}
        onPrev={() => stepLightbox(-1)}
        onNext={() => stepLightbox(1)}
      />
    </div>
  );
}
