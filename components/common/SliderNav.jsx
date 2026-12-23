export default function SliderNav({ prevClass, nextClass, paginationClass }) {
  return (
    <div className="sliderControl">
      <button
        type="button"
        className={`sliderNavBtn ${prevClass}`}
        aria-label="Previous slide"
      >
        <svg viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="1.4" width="100%" height="100%" aria-hidden="true">
          <path d="M23 7H2M7 1L1 7l6 6" />
        </svg>
      </button>

      <div className="sliderProgressWrap">
        <div className={`swiper-pagination ${paginationClass}`} />
      </div>

      <button
        type="button"
        className={`sliderNavBtn ${nextClass}`}
        aria-label="Next slide"
      >
        <svg viewBox="0 0 24 14" fill="none" stroke="currentColor" strokeWidth="1.4" width="100%" height="100%" aria-hidden="true">
          <path d="M1 7h21M17 1l6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
