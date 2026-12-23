'use client';

import { useEffect, useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { prefersReducedMotion } from '@/lib/animations';

export default function SmoothScroll({ children }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(prefersReducedMotion());
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: reduced ? 1 : 0.08,
        duration: reduced ? 0 : 1.1,
        smoothWheel: !reduced,
        wheelMultiplier: 0.85,
        touchMultiplier: 1.4,
        infinite: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
