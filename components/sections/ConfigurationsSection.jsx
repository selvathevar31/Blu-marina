'use client';

import AssetSlot from '@/components/common/AssetSlot';
import { ASSET_SLOTS } from '@/data/assets';
import styles from './ConfigurationsSection.module.css';

export default function ConfigurationsSection({ onCheckPrice, onPreviewMedia }) {
  return (
    <section id="project" className={styles.projectSection}>
      <div className={styles.sectionContainer}>
        <div className={`${styles.headingWrap} animateThis fadeIn`}>
          <span className={styles.eyebrow}>Configurations</span>
          <h2 className={styles.sectionTitle}>Township Residences</h2>
        </div>

        <div className={`${styles.cardsGrid} animateThis slideTop`}>
          {ASSET_SLOTS.configurations.map((item) => (
            <article key={item.id} className={styles.card}>
              <button
                type="button"
                className={styles.mediaBtn}
                onClick={() => onPreviewMedia?.({ title: item.unitLabel, ...item })}
                aria-label={`Preview ${item.unitLabel}`}
              >
                <div className={styles.imgWrap}>
                  <AssetSlot
                    src={item.src}
                    alt={item.alt || item.unitLabel}
                    objectFit="cover"
                    objectPosition={item.objectPosition || 'center center'}
                  />
                </div>
              </button>

              <h3 className={styles.unitName}>{item.unitLabel}</h3>
              {item.areaNote ? <p className={styles.areaLine}>{item.areaNote}</p> : null}

              <button
                type="button"
                className={styles.checkBtn}
                onClick={() => onCheckPrice?.(`Check Price — ${item.unitLabel}`)}
              >
                ₹ Check Price
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
