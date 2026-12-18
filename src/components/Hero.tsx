import { useRef } from 'react';
import { gsap } from '../gsap';
import { useMotion, useReady } from '../context';
import { scrollToTarget } from '../hooks/useLenis';
import { useGsap } from '../hooks/useGsap';
import { Lines } from './Lines';
import { hero } from '../data/content';

export default function Hero() {
  const { still } = useMotion();
  const { ready } = useReady();
  const ref = useRef<HTMLElement>(null);

  useGsap(ref, still, (el) => {
    if (!ready) return;
    const lines = el.querySelectorAll('[data-line]');
    gsap.set(lines, { yPercent: 115 });
    gsap.set(el.querySelectorAll('[data-in]'), { y: 28, opacity: 0 });
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.35 });
    tl.to(lines, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.7)
      .to(el.querySelectorAll('[data-in]'), { y: 0, opacity: 1, duration: 1, stagger: 0.1 }, 1.2);
    gsap.to(el.querySelector('[data-hero-inner]'), { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: el, start: 'center top', end: 'bottom top', scrub: true } });
  }, [ready]);

  const kicker = hero.kicker.split(' · ');
  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-12 pt-24 sm:px-10">
      <div className="pointer-events-none absolute -left-24 top-16 h-px w-[640px] -rotate-45 bg-gradient-to-r from-transparent via-blue to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-10 top-40 h-px w-[420px] -rotate-45 bg-gradient-to-r from-transparent via-blue/60 to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-24 h-px w-[640px] -rotate-45 bg-gradient-to-r from-transparent via-coral to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-10 bottom-10 h-px w-[420px] -rotate-45 bg-gradient-to-r from-transparent via-blue/70 to-transparent" aria-hidden="true" />
      <div data-hero-inner className="relative mx-auto grid w-full max-w-[1500px] items-center gap-10 lg:grid-cols-[.85fr_1.3fr] lg:gap-6">
        <div data-in className="mx-auto w-[min(78vw,460px)] lg:w-full lg:max-w-[640px]">
          <img src="/logo.png" alt="KRIPTO INFO TECH logo" width={990} height={810} className="logo-blend h-auto w-full select-none" />
        </div>
        <div className="text-center lg:text-left">
          <p data-in className="kicker flex flex-wrap items-center justify-center gap-x-3 gap-y-1 lg:justify-start">
            {kicker.map((k, i) => <span key={k} className="flex items-center gap-3">{i > 0 && <i className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />}{k}</span>)}
          </p>
          <h1 className="display mt-5 text-[clamp(2.1rem,3.7vw,3.8rem)] text-ink" aria-label={hero.headingLabel}>
            <Lines lines={[hero.headingLine1, <em className="not-italic text-accent">{hero.headingLine2}</em>]} />
          </h1>
          <div data-in className="rule-blue-pink mx-auto mt-6 w-[min(100%,460px)] lg:mx-0" aria-hidden="true" />
          <p data-in className="mx-auto mt-6 max-w-[62ch] text-[clamp(1rem,1.3vw,1.18rem)] leading-relaxed text-mute lg:mx-0">
            {hero.description}
          </p>
          <p data-in className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }} className="inline-flex h-[54px] items-center gap-3 rounded-full bg-white px-8 font-semibold text-[#05060c] no-underline transition-transform hover:-translate-y-0.5 hover:bg-coral hover:text-white">{hero.ctaPrimary}<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a>
            <a href="#works" onClick={(e) => { e.preventDefault(); scrollToTarget('#works'); }} className="inline-flex h-[54px] items-center rounded-full border border-blue/50 bg-card/70 px-8 font-semibold no-underline transition-all hover:-translate-y-0.5 hover:border-coral">{hero.ctaSecondary}</a>
          </p>
        </div>
      </div>
    </section>
  );
}
