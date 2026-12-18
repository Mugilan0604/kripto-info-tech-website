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

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 pb-10 pt-20 text-center sm:px-10">
      <div data-hero-inner className="relative w-full max-w-[1100px] ">
        <p data-in className="kicker">{hero.kicker}</p>
        <h1 className="display mt-5 text-[clamp(2.3rem,5.4vw,4.8rem)] text-ink" aria-label={hero.headingLabel}>
          <Lines lines={[hero.headingLine1, <em className="not-italic text-accent">{hero.headingLine2}</em>]} />
        </h1>
        <p data-in className="mx-auto mt-6 max-w-[68ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-mute">
          {hero.description}
        </p>
        <p data-in className="mt-8 flex flex-wrap justify-center gap-3">
          <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }} className="inline-flex h-[52px] items-center rounded-full bg-ink px-8 font-semibold text-ivory no-underline transition-transform hover:-translate-y-0.5 hover:bg-coral hover:text-white">{hero.ctaPrimary}</a>
          <a href="#works" onClick={(e) => { e.preventDefault(); scrollToTarget('#works'); }} className="inline-flex h-[52px] items-center rounded-full border border-line bg-card/70 px-8 font-semibold no-underline transition-all hover:-translate-y-0.5 hover:border-ink">{hero.ctaSecondary}</a>
        </p>
      </div>
    </section>
  );
}
