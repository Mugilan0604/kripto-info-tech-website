import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../gsap';

let instance: Lenis | null = null;
export const getLenis = () => instance;

export function scrollToTarget(target: string | number, offset = 0) {
  if (instance) instance.scrollTo(target, { offset, duration: 1.6, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  else if (typeof target === 'string') document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
  else window.scrollTo({ top: target, behavior: 'smooth' });
}

/** Smooth scrolling that stays in step with ScrollTrigger. Smoothing is switched off when animations are paused. */
export function useLenis(still: boolean) {
  useEffect(() => {
    const lenis = new Lenis({ lerp: still ? 1 : 0.085, wheelMultiplier: 0.95, smoothWheel: !still });
    instance = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); instance = null; };
  }, [still]);
}
