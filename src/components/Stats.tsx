import { useRef } from 'react';
import { gsap } from '../gsap';
import { useMotion } from '../context';
import { useGsap } from '../hooks/useGsap';

export default function Stats() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGsap(ref, still, (el, mm) => {
    const state = { v: 0 };
    const write = () => { if (num.current) num.current.textContent = String(Math.round(state.v)).padStart(3, '0'); };
    mm.add('(min-width: 768px)', () => {
      gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=130%', pin: true, scrub: 0.6 } })
        .fromTo(el.querySelector('[data-big]'), { scale: 0.82, opacity: 0.4 }, { scale: 1, opacity: 1, ease: 'none', duration: 0.35 }, 0)
        .to(state, { v: 100, ease: 'none', duration: 1, onUpdate: write }, 0)
        .fromTo(el.querySelectorAll('[data-corner]'), { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: 0.08, duration: 0.25, ease: 'none' }, 0.1);
    });
    mm.add('(max-width: 767px)', () => {
      gsap.to(state, { v: 100, duration: 2.4, ease: 'power2.out', onUpdate: write, scrollTrigger: { trigger: el, start: 'top 70%', once: true } });
    });
  });

  return (
    <section id="stats" ref={ref} className="relative -mt-8 flex min-h-[100svh] flex-col justify-between overflow-hidden rounded-t-[36px] bg-night px-5 py-8 text-ivory sm:px-10 sm:py-10 md:rounded-t-[56px]">
      <div className="flex justify-between gap-6 text-[.66rem] font-bold uppercase tracking-[.24em] text-ivory/55">
        <p data-corner className="max-w-[22ch]">Scope &middot; Build &middot; Test</p>
        <p data-corner className="max-w-[22ch] text-right">One team, no hand-offs</p>
      </div>
      <div data-big className="grid place-items-center">
        <p className="display flex items-baseline text-[clamp(7rem,30vw,28rem)] leading-[.8] tracking-[-.06em]" aria-label="100 percent">
          <span ref={num}>{still ? '100' : '000'}</span><span className="ml-[.04em] text-[.38em] text-accent">%</span>
        </p>
      </div>
      <div className="flex justify-between gap-6 text-[.66rem] font-bold uppercase tracking-[.24em] text-ivory/55">
        <p data-corner className="max-w-[26ch]">From first requirement to release</p>
        <p data-corner className="max-w-[26ch] text-right">The whole job stays with the same people</p>
      </div>
    </section>
  );
}
