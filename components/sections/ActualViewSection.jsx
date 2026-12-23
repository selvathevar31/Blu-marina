'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ASSET_SLOTS } from '@/data/assets';
import { DURATION, EASING, prefersReducedMotion } from '@/lib/animations';
import styles from './ActualViewSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function ActualViewSection() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const { actualView } = ASSET_SLOTS;

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: DURATION.slow,
          ease: EASING.smooth,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="partners"
      ref={sectionRef}
      className={styles.actualViewSection}
      aria-label={actualView.eyebrow}
    >
      <img
        src={actualView.src}
        alt={actualView.alt}
        className={styles.bgImage}
        decoding="async"
      />
      <div className={styles.topVeil} aria-hidden="true" />

      <div ref={contentRef} className={styles.contentWrap}>
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrowLine} aria-hidden="true" />
          <span className={styles.eyebrow}>{actualView.eyebrow}</span>
          <span className={styles.eyebrowLine} aria-hidden="true" />
        </div>
        <h2 className={styles.headline}>{actualView.headline}</h2>
      </div>
    </section>
  );
}
