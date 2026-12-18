import { useLayoutEffect, type RefObject } from 'react';
import { gsap } from '../gsap';

/** Runs `build` inside a gsap.matchMedia scope. Skipped entirely when animations are paused, so content stays in its final state. */
export function useGsap(ref: RefObject<HTMLElement | null>, still: boolean, build: (el: HTMLElement, mm: gsap.MatchMedia) => void, deps: unknown[] = []) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || still) return;
    const mm = gsap.matchMedia(el);
    build(el, mm);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still, ...deps]);
}

/**
 * Reveal elements when their section is on screen. Uses IntersectionObserver, so it still fires when the
 * visitor drags the scrollbar or jumps straight to a section (a one-shot ScrollTrigger can miss those).
 */
export function reveal(mm: gsap.MatchMedia, trigger: Element, targets: Element | Element[] | NodeListOf<Element>, from: gsap.TweenVars, to: gsap.TweenVars) {
  mm.add('(min-width: 0px)', () => {
    const els = Array.from(targets instanceof Element ? [targets] : targets);
    if (!els.length) return;
    gsap.set(els, from);
    let tween: gsap.core.Tween | null = null;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        tween = gsap.to(els, { ...to, clearProps: 'transform,opacity' });
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(trigger);
    return () => { io.disconnect(); tween?.kill(); gsap.set(els, { clearProps: 'transform,opacity' }); };
  });
}
