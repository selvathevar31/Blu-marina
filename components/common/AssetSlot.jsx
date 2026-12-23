import styles from './AssetSlot.module.css';

export default function AssetSlot({
  src,
  alt = '',
  type = 'image',
  placeholderLabel,
  objectFit = 'cover',
  objectPosition = 'center center',
  priority = false,
  className = '',
  videoRef = null,
}) {
  if (src && type === 'video') {
    return (
      <div className={`${styles.slot} ${className}`}>
        <video
          ref={videoRef}
          className={styles.media}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-label={alt}
          style={{ objectFit, objectPosition }}
        />
      </div>
    );
  }

  if (src && type === 'image') {
    return (
      <div className={`${styles.slot} ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          className={styles.media}
          style={{ objectFit, objectPosition }}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.slot} ${styles.placeholder} ${className}`}
      role="img"
      aria-label={placeholderLabel || 'Placeholder awaiting official Blu Marina render'}
    >
      <div className={styles.placeholderInner}>
        <span className={styles.placeholderBadge}>Blu Marina · Asset Pending</span>
        <span className={styles.placeholderText}>
          {placeholderLabel || 'Official project visual pending upload'}
        </span>
      </div>
    </div>
  );
}
