import { useRef } from 'react';
import { gsap } from '../gsap';
import { useMotion } from '../context';
import { useGsap, reveal } from '../hooks/useGsap';

import { scenes } from '../data/content';

const big = 'display uppercase';

/** Scene 1 (static). */
export function StoryOne() {
  return (
    <section className="relative grid min-h-[100svh] content-center overflow-hidden bg-ivory px-5 py-28 sm:px-10">
      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        <p className="kicker relative z-10"><b className="mr-3 text-accent">03</b>{scenes.process.kicker}</p>
        <h2 className={`${big} mt-6 text-[clamp(3rem,11.5vw,10.5rem)]`} aria-label={`${scenes.process.line1} ${scenes.process.line2}`}>
          <span className="line-mask"><span data-line>{scenes.process.line1}</span></span>
          <span className="line-mask"><span data-line className="text-accent">{scenes.process.line2}</span></span>
        </h2>
        <p data-copy className="mt-8 max-w-[44ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-mute">
          {scenes.process.body}
        </p>
      </div>
    </section>
  );
}

/** Scene 2 (static). */
export function StoryTwo() {
  const lines = scenes.mission.lines;
  return (
    <section className="relative grid min-h-[100svh] content-center overflow-hidden bg-ivory-2 px-5 py-24 sm:px-10">
      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        <p className="kicker"><b className="mr-3 text-accent">04</b>{scenes.mission.kicker}</p>
        <h2 className="mt-6" aria-label={lines.join(' ')}>
          {lines.map((l) => (
            <span key={l} className={`${big} relative block text-[clamp(3rem,12.5vw,11.5rem)] leading-[.98]`} aria-hidden="true">
              <span className="outline-text block [--stroke:var(--ink)] [--fill:var(--ivory-2)]">{l}</span>
              <span data-fill className="absolute inset-0 block text-ink">{l}</span>
            </span>
          ))}
        </h2>
        <span data-glow className="glow-line mt-10 block h-[3px] w-full origin-left" aria-hidden="true" />
        <p className="mt-6 max-w-[50ch] text-[clamp(1rem,1.4vw,1.15rem)] text-mute">{scenes.mission.body}</p>
      </div>
    </section>
  );
}

/** Scene 3 (static). */
export function StoryThree() {
  return (
    <section className="relative grid min-h-[100svh] content-center overflow-hidden bg-ivory px-5 py-28 sm:px-10">
      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        <p className="kicker"><b className="mr-3 text-accent">05</b>{scenes.why.kicker}</p>
        <h2 className={`${big} mt-6 text-[clamp(2.7rem,10.5vw,9.5rem)]`} aria-label={`${scenes.why.line1} ${scenes.why.line2}`}>
          <span className="line-mask"><span data-line>{scenes.why.line1}</span></span>
          <span className="line-mask"><span data-line className="text-accent">{scenes.why.line2}</span></span>
        </h2>
        <p data-copy className="mt-8 max-w-[40ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-mute">
          {scenes.why.body}
        </p>
      </div>
    </section>
  );
}

/** Scene 4: who we are, in oversized outlined type on charcoal. */
export function StoryFour() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, still, (el, mm) => {
    reveal(mm, el, el.querySelectorAll('[data-rise]'), { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', stagger: 0.14 });
    gsap.to(el.querySelectorAll('[data-blob]'), { y: (i) => (i % 2 ? -160 : 160), ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  return (
    <section ref={ref} className="scope-dark relative grid min-h-[100svh] content-center overflow-hidden rounded-t-[36px] bg-night px-5 py-24 text-paper sm:px-10 md:rounded-t-[56px]">
      <span data-blob className="pointer-events-none absolute -left-24 top-[12%] h-[420px] w-[420px] rounded-full bg-coral/15 blur-[110px]" aria-hidden="true" />
      <span data-blob className="pointer-events-none absolute -right-20 bottom-[8%] h-[360px] w-[360px] rounded-full bg-amber/10 blur-[100px]" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 opacity-[.18] [background-image:radial-gradient(circle,#ffffff_1px,transparent_1.4px)] [background-size:34px_34px]" aria-hidden="true" />
      <div className="relative z-10 mx-auto w-full max-w-[1360px]">
        <p data-rise className="kicker !text-paper/60"><b className="mr-3 text-accent">06</b>{scenes.vision.kicker}</p>
        <h2 data-rise className={`${big} outline-text [--stroke:#ffffff] [--fill:var(--night)] mt-6 text-[clamp(2.8rem,10.5vw,9.5rem)] leading-[.98]`}>{scenes.vision.heading}</h2>
        <p data-rise className="mt-9 max-w-[46ch] text-[clamp(1rem,1.5vw,1.2rem)] leading-relaxed text-paper/70">{scenes.vision.body}</p>
      </div>
    </section>
  );
}
