'use client';

import { useEffect, useState } from 'react';
import ResponsiveImage from './ResponsiveImage';

export default function HeroMedia() {
  const [useStill, setUseStill] = useState(true);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 767px)');
    const update = () => {
      setUseStill(reduced.matches || compact.matches);
      setMobile(compact.matches);
    };
    update();
    reduced.addEventListener('change', update);
    compact.addEventListener('change', update);
    return () => {
      reduced.removeEventListener('change', update);
      compact.removeEventListener('change', update);
    };
  }, []);

  if (useStill) return <ResponsiveImage name={mobile ? 'building' : 'aerial'} alt="Aerial view of Floating Leaf’s distinctive eco-luxury architecture and tropical grounds" crop={mobile ? 'portrait' : undefined} className="hero-media" sizes="100vw" priority />;

  return (
    <>
      <ResponsiveImage name="aerial" alt="" className="hero-media hero-poster" sizes="100vw" priority />
      <video className="hero-media" autoPlay muted loop playsInline preload="metadata" poster="/images/aerial-1920.webp" disablePictureInPicture disableRemotePlayback aria-hidden="true" tabIndex={-1}>
        <source src="/media/floating-leaf-hero.webm" type="video/webm" />
      </video>
    </>
  );
}
