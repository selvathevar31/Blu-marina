'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import AssetSlot from '@/components/common/AssetSlot';
import SliderNav from '@/components/common/SliderNav';
import { ASSET_SLOTS } from '@/data/assets';
import styles from './HighlightsSection.module.css';

export default function HighlightsSection({ onPreviewMedia }) {
  return (
    <section id="phSection" className={styles.phSection}>
      <div className="bmContainer">
        <h2 className="title animateThis fadeIn">
          <span>Highlights</span>
          Elegance In Every Frame
        </h2>

        <div className="animateThis slideTop">
          <Swiper
            modules={[Navigation, Pagination]}
            slidesPerView={1.3}
            spaceBetween={20}
            speed={1000}
            pagination={{ el: '.ph-pagination', type: 'progressbar' }}
            navigation={{ prevEl: '.ph-swiper-button-prev', nextEl: '.ph-swiper-button-next' }}
            breakpoints={{
              575: { slidesPerView: 2, spaceBetween: 20 },
              991: { slidesPerView: 2.2, spaceBetween: 26 },
              1024: { slidesPerView: 3.3, spaceBetween: '1.9%' },
            }}
            className={styles.phSwiper}
          >
            {ASSET_SLOTS.highlights.map((item) => (
              <SwiperSlide key={item.id} className={styles.slide}>
                <button
                  type="button"
                  className={styles.phBox}
                  onClick={() => onPreviewMedia?.(item)}
                >
                  <div className={styles.phImg}>
                    <AssetSlot
                      src={item.src}
                      alt={item.alt || item.title}
                      placeholderLabel={item.placeholderLabel}
                      objectFit="cover"
                      objectPosition={item.objectPosition || 'center center'}
                      priority
                    />
                  </div>
                  <span className={styles.phTitle}>{item.title}</span>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <SliderNav
          prevClass="ph-swiper-button-prev"
          nextClass="ph-swiper-button-next"
          paginationClass="ph-pagination"
        />
      </div>
    </section>
  );
}
