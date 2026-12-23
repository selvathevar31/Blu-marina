/**
 * Blu Marina — Animation & Reduced-Motion Utilities
 *
 * Prepared for scroll-triggered reveals and transitions once the Runwal Raaya
 * reference audit defines exact timing, easing, and trigger thresholds.
 */

export const EASING = {
  smooth: 'power2.out',
  expo: 'expo.out',
  inOut: 'power2.inOut',
};

export const DURATION = {
  fast: 0.3,
  normal: 0.6,
  slow: 1.0,
};

export function prefersReducedMotion() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
