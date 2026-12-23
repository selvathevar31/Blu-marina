'use client';

import { useEffect, useState } from 'react';
import { SUPPLIED_ASSETS } from '@/data/assets';
import { PROJECT_INFO } from '@/data/project';
import styles from './SiteHeader.module.css';

const NAV_ITEMS = [
  { href: '#phSection', id: 'phSection', label: 'Highlights' },
  { href: '#amentSection', id: 'amentSection', label: 'Amenities' },
  { href: '#project', id: 'project', label: 'Configuration' },
  { href: '#partners', id: 'partners', label: 'Our Partners' },
  { href: '#connectivity', id: 'connectivity', label: 'Location' },
  { href: '#aboutUs', id: 'aboutUs', label: 'About Us' },
  { href: '#contactUs', id: 'contactUs', label: 'Contact Us' },
];

export default function SiteHeader({ onEnquireClick }) {
  const [isFixed, setIsFixed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsFixed(y > 30);

      const headerOffset = 135;
      let current = '';
      const sections = document.querySelectorAll('main section[id]');
      sections.forEach((sec) => {
        const top = sec.offsetTop - headerOffset;
        const height = sec.offsetHeight;
        if (y >= top && y < top + height) {
          current = sec.getAttribute('id') || '';
        }
      });
      setActiveId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    const offset = window.innerWidth >= 992 ? 108 : 77;
    const top = Math.max(0, target.offsetTop - offset);
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <>
      <header className={`${styles.header} ${isFixed ? styles.fixed : ''}`}>
        <div className="bmContainer">
          <div className={styles.row}>
            <div className={styles.mobileToggleWrap}>
              <button
                type="button"
                className={`${styles.menuBtn} ${mobileOpen ? styles.menuBtnActive : ''}`}
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
              >
                <span />
                <span />
                <span />
                <span />
              </button>
            </div>

            <div className={styles.brandCol}>
              <a
                href="#top"
                className={styles.projectLogo}
                aria-label={`${PROJECT_INFO.brand.projectName} by ${PROJECT_INFO.brand.developerName}`}
              >
                <span className={styles.logoDesktopWh}>
                  <img
                    src={SUPPLIED_ASSETS.projectLogo.src}
                    alt={SUPPLIED_ASSETS.projectLogo.alt}
                    className={styles.brandLogoImg}
                  />
                </span>
                <span className={styles.logoDesktopClr}>
                  <img
                    src={SUPPLIED_ASSETS.projectLogo.src}
                    alt={SUPPLIED_ASSETS.projectLogo.alt}
                    className={styles.brandLogoImg}
                  />
                </span>
              </a>
            </div>

            <div className={styles.menuCol}>
              <nav className={`${styles.nav} ${mobileOpen ? styles.navOpen : ''}`} aria-label="Primary navigation">
                <div className={styles.navInner}>
                  <ul className={styles.menuList}>
                    {NAV_ITEMS.map((item) => (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item.id)}
                          className={activeId === item.id ? styles.activeLink : ''}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.navCtaWrap}>
                    <button
                      type="button"
                      className={`cta ${styles.enquireBtn}`}
                      onClick={() => {
                        setMobileOpen(false);
                        onEnquireClick?.('Header Enquire Now');
                      }}
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </nav>
            </div>

            <div className={styles.developerCol}>
              <a href="#aboutUs" onClick={(e) => handleNavClick(e, 'aboutUs')} className={styles.developerLogo}>
                <img
                  src={SUPPLIED_ASSETS.developerLogo.src}
                  alt={SUPPLIED_ASSETS.developerLogo.alt}
                  className={styles.devImg}
                />
                <span className={styles.devCaption}>MADHAV CONSTRUCTIONS</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className={styles.menuOverlay}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  );
}
