'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SUPPLIED_ASSETS } from '@/data/assets';
import { PROJECT_INFO } from '@/data/project';
import styles from './FooterSection.module.css';

export default function FooterSection() {
  const [openPanel, setOpenPanel] = useState(null); // disclaimer | terms | privacy | null
  const { legal, brand } = PROJECT_INFO;

  const toggle = (key) => {
    setOpenPanel((prev) => (prev === key ? null : key));
  };

  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.band}>
        <div className="bmContainer">
          <button
            type="button"
            className={`${styles.accordionBtn} ${openPanel === 'disclaimer' ? styles.open : ''}`}
            onClick={() => toggle('disclaimer')}
            aria-expanded={openPanel === 'disclaimer'}
          >
            Disclaimer
          </button>
          {openPanel === 'disclaimer' && (
            <div className={styles.accordionBody}>
              <p>{legal.fullDisclaimer}</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.band}>
        <div className="bmContainer">
          <button
            type="button"
            className={`${styles.accordionBtn} ${openPanel === 'terms' ? styles.open : ''}`}
            onClick={() => toggle('terms')}
            aria-expanded={openPanel === 'terms'}
          >
            Terms &amp; Conditions
          </button>
          {openPanel === 'terms' && (
            <div className={styles.accordionBody}>
              <p>{legal.terms}</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.band}>
        <div className="bmContainer">
          <button
            type="button"
            className={`${styles.accordionBtn} ${openPanel === 'privacy' ? styles.open : ''}`}
            onClick={() => toggle('privacy')}
            aria-expanded={openPanel === 'privacy'}
          >
            Privacy Policy
          </button>
          {openPanel === 'privacy' && (
            <div className={styles.accordionBody}>
              <p>{legal.privacy}</p>
            </div>
          )}
        </div>
      </div>

      <div className={styles.brandMetaBand}>
        <div className="bmContainer">
          <div className={styles.brandMetaInner}>
            <div className={styles.brandLockup}>
              <img
                src={SUPPLIED_ASSETS.developerLogo.src}
                alt={SUPPLIED_ASSETS.developerLogo.alt}
                className={styles.footerLogo}
              />
              <span>
                {brand.projectName} · {brand.developerName}
              </span>
            </div>

            <div className={styles.metaLinks}>
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/terms-conditions">Terms &amp; Conditions</Link>
              <Link href="/privacy-policy">Privacy Policy</Link>
              <span>{legal.copyright}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
