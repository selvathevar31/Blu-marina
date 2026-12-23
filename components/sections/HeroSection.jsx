'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ASSET_SLOTS } from '@/data/assets';
import { prefersReducedMotion } from '@/lib/animations';
import styles from './HeroSection.module.css';

const HERO_VIDEOS = ASSET_SLOTS.heroSlides;

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [muted, setMuted] = useState(true);
  const [isInView, setIsInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef(null);
  const videoRefs = useRef([]);

  // Track reduced-motion preference
  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause hero playback when scrolled outside viewport
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Synchronize playback, preload, muted state, and crossfade handoff
  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];
    const nextIndex = (activeIndex + 1) % HERO_VIDEOS.length;
    const nextVideo = videoRefs.current[nextIndex];

    // Preload next video cleanly without playing it prematurely
    if (nextVideo && nextVideo !== activeVideo) {
      nextVideo.muted = muted;
      if (nextVideo.readyState === 0) {
        nextVideo.load();
      }
    }

    if (!activeVideo) return;
    activeVideo.muted = muted;

    if (reducedMotion || !isInView) {
      activeVideo.pause();
      return;
    }

    const playPromise = activeVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback if unmuted autoplay is blocked by browser policy
        if (!activeVideo.muted) {
          activeVideo.muted = true;
          setMuted(true);
          activeVideo.play().catch(() => {});
        }
      });
    }

    // Pause inactive video after the 900ms crossfade settles
    const pauseTimer = setTimeout(() => {
      videoRefs.current.forEach((vid, idx) => {
        if (vid && idx !== activeIndex) {
          vid.pause();
          vid.currentTime = 0;
        }
      });
    }, 950);

    return () => clearTimeout(pauseTimer);
  }, [activeIndex, isInView, muted, reducedMotion]);

  const handleVideoEnded = useCallback((endedIdx) => {
    if (reducedMotion) return;
    setActiveIndex((current) => {
      if (current !== endedIdx) return current;
      const nextIdx = (endedIdx + 1) % HERO_VIDEOS.length;
      const nextVid = videoRefs.current[nextIdx];
      if (nextVid) {
        nextVid.currentTime = 0;
        nextVid.muted = muted;
        nextVid.play().catch(() => {});
      }
      return nextIdx;
    });
  }, [muted, reducedMotion]);

  const toggleVolume = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      vid.muted = nextMuted;
      if (idx === activeIndex && !nextMuted && !reducedMotion) {
        vid.play().catch(() => {});
      }
    });
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className={styles.heroSection}
      aria-label="Blu Marina Hero"
    >
      <div className={styles.bannerCol}>
        <div className={styles.mediaArea}>
          {HERO_VIDEOS.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <video
                key={slide.id}
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                src={slide.src}
                aria-label={slide.alt}
                autoPlay={idx === 0 && !reducedMotion}
                muted
                playsInline
                preload="auto"
                onEnded={() => handleVideoEnded(idx)}
                className={`${styles.heroVideo} ${
                  isActive ? styles.heroVideoActive : styles.heroVideoInactive
                }`}
              />
            );
          })}

          <div className={styles.topGradient} aria-hidden="true" />

          <button
            type="button"
            onClick={toggleVolume}
            className={`${styles.toggleVlm} ${!muted ? styles.toggleVlmActive : ''}`}
            aria-label={muted ? 'Unmute hero video' : 'Mute hero video'}
          />
        </div>
      </div>

      <div className={styles.topRightRera} aria-label="MahaRERA Reference">
        <div className={styles.reraCopy}>
          <span className={styles.reraSmall}>MahaRERA Registration No.</span>
          <span className={styles.reraNum}>Pending Verification</span>
          <span className={styles.reraUrl}>maharera.maharashtra.gov.in</span>
        </div>
        <div className={styles.reraQrBox} aria-hidden="true">
          QR
        </div>
      </div>
    </section>
  );
}
