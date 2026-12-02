'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Motion() {
  const scope = useRef(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const elements = gsap.utils.toArray('[data-reveal]');
      elements.forEach(element => {
        gsap.from(element, {
          opacity: 0.45,
          y: 16,
          duration: 0.55,
          ease: 'power2.out',
          immediateRender: false,
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh, { once: true });
      document.fonts.ready.then(refresh);
      return () => window.removeEventListener('load', refresh);
    });
    return () => media.revert();
  }, { scope });

  return <span ref={scope} hidden aria-hidden="true" />;
}
