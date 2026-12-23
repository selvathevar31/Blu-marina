'use client';

import { useEffect, useRef, useState } from 'react';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import SiteHeader from '@/components/sections/SiteHeader';
import HeroSection from '@/components/sections/HeroSection';
import HighlightsSection from '@/components/sections/HighlightsSection';
import AmenitiesSection from '@/components/sections/AmenitiesSection';
import ConfigurationsSection from '@/components/sections/ConfigurationsSection';
import ActualViewSection from '@/components/sections/ActualViewSection';
import LocationSection from '@/components/sections/LocationSection';
import AboutUsSection from '@/components/sections/AboutUsSection';
import ContactSection from '@/components/sections/ContactSection';
import ComplianceSection from '@/components/sections/ComplianceSection';
import FooterSection from '@/components/sections/FooterSection';
import FloatingActions from '@/components/sections/FloatingActions';
import { prefersReducedMotion } from '@/lib/animations';

export default function BluMarinaLanding() {
  const [activeModal, setActiveModal] = useState(null); // 'enquiry' | 'brochure' | null
  const [modalSource, setModalSource] = useState('Popup Form');
  const [previewItem, setPreviewItem] = useState(null);
  const autoOpenedRef = useRef(false);

  // Scroll-reveal observer matching reference check_if_in_view() + MutationObserver for Fast Refresh
  useEffect(() => {
    const revealAllIfReduced = () => {
      document.querySelectorAll('.animateThis').forEach((el) => el.classList.add('in-view'));
    };

    if (prefersReducedMotion()) {
      revealAllIfReduced();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '120px 0px 120px 0px' }
    );

    const observeNodes = () => {
      document.querySelectorAll('.animateThis:not(.in-view)').forEach((el) => {
        observer.observe(el);
      });
    };

    observeNodes();
    const mutObserver = new MutationObserver(observeNodes);
    mutObserver.observe(document.body, { childList: true, subtree: true });

    // Safety fallback so no element ever stays stuck at opacity: 0
    const safetyTimer = setTimeout(revealAllIfReduced, 1200);

    return () => {
      observer.disconnect();
      mutObserver.disconnect();
      clearTimeout(safetyTimer);
    };
  }, []);

  // Auto-open Register Your Interest modal after 5s once on initial load (matches reference)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!autoOpenedRef.current) {
        autoOpenedRef.current = true;
        setActiveModal((curr) => curr || 'enquiry');
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const openEnquiryModal = (source) => {
    autoOpenedRef.current = true;
    setModalSource(source || 'Popup Form');
    setActiveModal('enquiry');
  };

  const openBrochureModal = () => {
    autoOpenedRef.current = true;
    setActiveModal('brochure');
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div id="blu-marina-root">
      <SiteHeader onEnquireClick={openEnquiryModal} />

      <main>
        {/* 01 — HERO */}
        <HeroSection />

        {/* 02 — HIGHLIGHTS */}
        <HighlightsSection onPreviewMedia={setPreviewItem} />

        {/* 05 — AMENITIES */}
        <AmenitiesSection onPreviewMedia={setPreviewItem} />

        {/* 06 — CONFIGURATION */}
        <ConfigurationsSection
          onCheckPrice={openEnquiryModal}
          onPreviewMedia={setPreviewItem}
        />

        {/* 07 — ACTUAL VIEW FROM APARTMENT */}
        <ActualViewSection />

        {/* 08 — LOCATION */}
        <LocationSection />

        {/* 09 — ABOUT US */}
        <AboutUsSection />

        {/* 10 — CONTACT US */}
        <ContactSection />

        {/* 11 — COMPLIANCE & RERA */}
        <ComplianceSection />
      </main>

      {/* 12 — FOOTER */}
      <FooterSection />

      {/* FLOATING ACTIONS & MODALS */}
      <FloatingActions
        activeModal={activeModal}
        modalSource={modalSource}
        previewItem={previewItem}
        onOpenEnquiry={openEnquiryModal}
        onOpenBrochure={openBrochureModal}
        onCloseModal={closeModal}
        onClosePreview={() => setPreviewItem(null)}
      />
    </div>
  );
}
