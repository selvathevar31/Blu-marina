'use client';

import { useState } from 'react';
import {
  ChevronDown,
  Cross,
  GraduationCap,
  MapPin,
  Route,
  TrainFront,
  Trees,
} from 'lucide-react';
import { PROJECT_INFO } from '@/data/project';
import styles from './LocationSection.module.css';

const CATEGORY_ICONS = {
  connectivity: TrainFront,
  leisure: Trees,
  health: Cross,
  education: GraduationCap,
  infrastructure: Route,
};

export default function LocationSection() {
  const { location } = PROJECT_INFO;
  const [openIds, setOpenIds] = useState({ connectivity: true });

  const toggleCategory = (id) => {
    setOpenIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="connectivity" className={styles.connectivitySection}>
      <div className="bmContainer">
        <div className={`${styles.headingWrap} animateThis fadeIn`}>
          <span className={styles.eyebrow}>{location.eyebrow}</span>
          <h2 className={styles.sectionTitle}>{location.title}</h2>
          <span className={styles.headingRule} aria-hidden="true" />
        </div>

        <div className={styles.splitGrid}>
          {/* Left Panel (~56%) — Interactive Project Map */}
          <div className={`${styles.mapCol} animateThis slideRight`}>
            <div className={styles.mapFrame}>
              <iframe
                src={location.mapEmbedUrl}
                title="Madhav Blu Marina Kalyan Location Map"
                className={styles.mapIframe}
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <a
                href={location.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapPinBadge}
              >
                <MapPin className={styles.mapPinIcon} size={16} aria-hidden="true" />
                <span>Madhav Blu Marina</span>
              </a>
            </div>
          </div>

          {/* Center Vertical Gold Divider */}
          <div className={styles.verticalDivider} aria-hidden="true" />

          {/* Right Panel (~44%) — What's Nearby? Accordion */}
          <div className={`${styles.nearbyCol} animateThis slideLeft`}>
            <h3 className={styles.nearbyHeading}>{location.nearbyHeading}</h3>

            <div className={styles.accordionList}>
              {location.categories.map((cat) => {
                const isOpen = Boolean(openIds[cat.id]);
                const IconComponent = CATEGORY_ICONS[cat.icon] || TrainFront;

                return (
                  <div
                    key={cat.id}
                    className={`${styles.accordionCard} ${
                      isOpen ? styles.accordionCardOpen : ''
                    }`}
                  >
                    <button
                      type="button"
                      className={styles.accordionHeader}
                      aria-expanded={isOpen}
                      aria-controls={`nearby-panel-${cat.id}`}
                      onClick={() => toggleCategory(cat.id)}
                    >
                      <span className={styles.headerLeft}>
                        <span className={styles.iconBadge} aria-hidden="true">
                          <IconComponent size={18} strokeWidth={1.9} />
                        </span>
                        <span className={styles.catTitle}>
                          {cat.title}{' '}
                          <span className={styles.catCount}>({cat.items.length})</span>
                        </span>
                      </span>

                      <ChevronDown
                        size={18}
                        className={`${styles.chevron} ${
                          isOpen ? styles.chevronRotated : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <div
                      id={`nearby-panel-${cat.id}`}
                      className={`${styles.accordionBodyWrap} ${
                        isOpen ? styles.accordionBodyOpen : ''
                      }`}
                    >
                      <div className={styles.accordionBodyInner}>
                        <ul className={styles.itemList}>
                          {cat.items.map((entry, idx) => (
                            <li key={idx} className={styles.itemRow}>
                              <span className={styles.itemName}>
                                <span className={styles.itemDot} aria-hidden="true" />
                                <span>{entry.name}</span>
                              </span>
                              <span
                                className={`${styles.itemTime} ${
                                  entry.isProposed ? styles.proposedTime : ''
                                }`}
                              >
                                {entry.time}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
