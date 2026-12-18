import { useEffect, useRef, useState } from 'react';
import { gsap } from '../gsap';
import { useMotion, useReady } from '../context';
import { company } from '../data/content';

/** Full-screen loading screen: a big counter that follows real load progress, then lifts away. */
export default function Preloader() {
  const { still } = useMotion();
  const { ready, setReady } = useReady();
  const [gone, setGone] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (still) { setReady(true); setGone(true); return; }
    document.body.style.overflow = 'hidden';
    const state = { v: 0 };
    const write = () => {
      if (num.current) num.current.textContent = String(Math.round(state.v)).padStart(3, '0');
      if (bar.current) bar.current.style.transform = `scaleX(${state.v / 100})`;
    };
    // creep towards 88% while assets load
    const creep = gsap.to(state, { v: 88, duration: 2.2, ease: 'power2.out', onUpdate: write });
    const loaded = new Promise<void>((res) => (document.readyState === 'complete' ? res() : window.addEventListener('load', () => res(), { once: true })));
    const fonts = (document.fonts?.ready ?? Promise.resolve()).then(() => undefined);
    const minTime = new Promise<void>((res) => setTimeout(res, 1900));
    let cancelled = false;
    Promise.all([loaded, fonts, minTime]).then(() => {
      if (cancelled) return;
      creep.kill();
      gsap.timeline()
        .to(state, { v: 100, duration: 0.55, ease: 'power1.inOut', onUpdate: write })
        .add(() => { document.body.style.overflow = ''; setReady(true); }, '+=0.2')
        .to(wrap.current, { clipPath: 'inset(0 0 100% 0 round 0 0 48px 48px)', duration: 1.15, ease: 'power4.inOut' }, '<')
        .to(wrap.current?.querySelector('[data-pl-in]') ?? {}, { yPercent: -18, opacity: 0, duration: 0.9, ease: 'power3.in' }, '<')
        .add(() => setGone(true));
    });
    return () => { cancelled = true; creep.kill(); document.body.style.overflow = ''; };
  }, [still, setReady]);

  if (gone || (still && ready)) return null;
  return (
    <div ref={wrap} role="status" aria-live="polite" aria-label="Loading" className="scope-dark fixed inset-0 z-[90] flex flex-col justify-between bg-night px-5 py-6 text-paper sm:px-10 sm:py-9" style={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}>
      <div data-pl-in className="flex items-center justify-between text-[.66rem] font-bold uppercase tracking-[.24em] text-paper/55">
        <p>{company.name}</p>
        <p>Loading</p>
      </div>
      <p data-pl-in className="display flex items-baseline justify-center text-[clamp(7rem,30vw,28rem)] leading-[.8] tracking-[-.06em]">
        <span ref={num}>000</span><span className="ml-[.04em] text-[.38em] text-accent">%</span>
      </p>
      <div data-pl-in>
        <span className="block h-[2px] w-full bg-paper/15"><span ref={bar} className="glow-line block h-full origin-left" style={{ transform: 'scaleX(0)' }} /></span>
        <div className="mt-4 flex justify-between text-[.66rem] font-bold uppercase tracking-[.24em] text-paper/55">
          <p className="max-w-[46ch]">{company.tagline}</p>
          <p className="text-right">{company.name}</p>
        </div>
      </div>
    </div>
  );
}
