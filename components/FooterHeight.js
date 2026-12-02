'use client';

import { useEffect } from 'react';

export default function FooterHeight() {
  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;
    const update = () => document.documentElement.style.setProperty('--footer-h', `${footer.offsetHeight}px`);
    const observer = new ResizeObserver(update);
    observer.observe(footer);
    update();
    return () => observer.disconnect();
  }, []);
  return null;
}
