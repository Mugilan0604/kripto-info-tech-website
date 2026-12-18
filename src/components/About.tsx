import { useRef } from 'react';
import { gsap } from '../gsap';
import { useMotion } from '../context';
import { useGsap, reveal } from '../hooks/useGsap';
import { scrollToTarget } from '../hooks/useLenis';
import { projects, team, about } from '../data/content';
import PointerHeading from './PointerHeading';

function Badge({ label, tone, delay }: { label: string; tone: string; delay: string }) {
  const text = `${label} • ${label} • ${label} • `;
  return (
    <span className={`relative grid h-[92px] w-[92px] place-items-center rounded-full ${tone}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full [animation:spin_14s_linear_infinite]" style={{ animationDelay: delay }} aria-hidden="true">
        <defs><path id={`c-${label}`} d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs>
        <text fontSize="9.5" fontWeight="800" letterSpacing="2.6" fill="currentColor"><textPath href={`#c-${label}`}>{text}</textPath></text>
      </svg>
      <span className="text-[1.5rem] font-extrabold">{label[0]}</span>
    </span>
  );
}

export default function About() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, still, (el, mm) => {
    reveal(mm, el, el.querySelectorAll('[data-rise]'), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.12 });
    gsap.fromTo(el.querySelector('[data-shot]'), { yPercent: 6 }, { yPercent: -6, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
  return (
    <section id="about" ref={ref} className="relative bg-ivory-2 px-5 py-24 sm:px-10 md:py-36">
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      <div className="mx-auto grid max-w-[1360px] items-center gap-12 md:grid-cols-[1.05fr_1fr] md:gap-20">
        <div data-rise>
          <div data-shot className="rounded-[28px] bg-night p-4 ring-1 ring-line sm:p-6">
            <div className="overflow-hidden rounded-xl bg-white"><img src={projects[0].image} alt="Dashboard preview from one of our concept projects" loading="lazy" className="aspect-[1200/640] w-full object-cover object-top" /></div>
          </div>
        </div>
        <div>
          <p data-rise className="kicker"><b className="mr-3 text-sky">02</b>{about.kicker}</p>
          <div data-rise><PointerHeading handSize={1.45} clearance={1.7} className="display mt-5 text-[clamp(2.2rem,5vw,4.4rem)]" label={about.heading} lines={[['Who', { t: 'We', c: true }, { t: 'Are', c: true }]]} /></div>
          <p data-rise className="mt-6 max-w-[50ch] text-[1.08rem] leading-relaxed text-mute">
            {about.body}
          </p>
          <ul data-rise className="mt-6 flex flex-wrap gap-2">
            {team.map((t) => <li key={t.role} title={t.desc} className="rounded-full border border-line bg-card px-3.5 py-1.5 text-[.78rem] font-semibold">{t.role}</li>)}
          </ul>
          <div data-rise className="mt-9 flex flex-wrap items-center gap-5">
            <Badge label="Scope" tone="bg-coral text-white" delay="0s" />
            <Badge label="Build" tone="bg-white text-[#05060c]" delay="-3s" />
            <Badge label="Test" tone="bg-amber text-white" delay="-6s" />
            <a href="#works" onClick={(e) => { e.preventDefault(); scrollToTarget('#works'); }} className="ml-2 inline-flex items-center gap-2 border-b-2 border-coral pb-1 text-[.9rem] font-bold no-underline hover:text-accent">
              {about.link} <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
