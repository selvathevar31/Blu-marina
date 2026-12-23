'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import AssetSlot from '@/components/common/AssetSlot';
import SliderNav from '@/components/common/SliderNav';
import { ASSET_SLOTS } from '@/data/assets';
import styles from './AmenitiesSection.module.css';

export default function AmenitiesSection({ onPreviewMedia }) {
  return (
    <section id="amentSection" className={styles.amentSection}>
      <div className="bmContainer">
        <div className={styles.row}>
          <div className={`${styles.leftCol} animateThis fadeIn`}>
            <h2 className={styles.headingWrap}>
              <span className={styles.heroCount}>60+</span>
              <span className={styles.heroLabel}>Amenities</span>
            </h2>
          </div>

          <div className={`${styles.rightCol} animateThis slideTop`}>
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1.3}
              spaceBetween={20}
              speed={1000}
              autoplay={{ delay: 5000, disableOnInteraction: true }}
              pagination={{ el: '.ament-pagination', type: 'progressbar' }}
              navigation={{
                prevEl: '.ament-swiper-button-prev',
                nextEl: '.ament-swiper-button-next',
              }}
              breakpoints={{
                575: { slidesPerView: 2, spaceBetween: 20 },
                991: { slidesPerView: 2, spaceBetween: 30 },
                1024: { slidesPerView: 2.3, spaceBetween: '2%' },
              }}
              className={styles.amentSwiper}
            >
              {ASSET_SLOTS.amenities.map((item) => (
                <SwiperSlide key={item.id}>
                  <button
                    type="button"
                    className={styles.amentBox}
                    onClick={() => onPreviewMedia?.(item)}
                  >
                    <div className={styles.amentImgBox}>
                      <AssetSlot
                        src={item.src}
                        alt={item.alt || `${item.title} — ${item.level}`}
                        objectFit="cover"
                        objectPosition={item.objectPosition || 'center center'}
                        priority
                      />
                    </div>
                    <div className={styles.captionBlock}>
                      <span className={styles.amentTitle}>{item.title}</span>
                      <span className={styles.captionRule} aria-hidden="true" />
                      <span className={styles.amentLevel}>{item.level}</span>
                    </div>
                  </button>
                </SwiperSlide>
              ))}
            </Swiper>

            <SliderNav
              prevClass="ament-swiper-button-prev"
              nextClass="ament-swiper-button-next"
              paginationClass="ament-pagination"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
