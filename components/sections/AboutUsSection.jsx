'use client';

import { useEffect, useRef, useState } from 'react';
import { PROJECT_INFO } from '@/data/project';
import { prefersReducedMotion } from '@/lib/animations';
import styles from './AboutUsSection.module.css';

export default function AboutUsSection() {
  const { developer } = PROJECT_INFO;
  const sectionRef = useRef(null);
  const [counts, setCounts] = useState(() => developer.stats.map((s) => s.value));
  const animatedRef = useRef(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const start = performance.now();
          const duration = 1600;
          const step = (now) => {
            const progress = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCounts(
              developer.stats.map((stat) => Math.max(1, Math.round(stat.value * eased)))
            );
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setCounts(developer.stats.map((s) => s.value));
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [developer.stats]);

  return (
    <section id="aboutUs" ref={sectionRef} className={styles.aboutUs}>
      <div className={styles.archBackdrop} aria-hidden="true" />
      <div className={`bmContainer ${styles.contentContainer}`}>
        <div className={styles.centerWrap}>
          <div className="animateThis slideTop">
            <h2 className="title">
              <span>{developer.eyebrow}</span>
              {developer.title}
            </h2>
            <p className={styles.description}>{developer.description}</p>
          </div>

          <div className={styles.counterWrp}>
            {developer.stats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`${styles.statCol} animateThis slideTop`}
                style={{ transitionDelay: `${idx * 0.1}s` }}
              >
                <div className={styles.countBox}>
                  <h5>{counts[idx]}</h5>
                  <span>{stat.suffix}</span>
                </div>
                <span className={styles.counterTxt}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
