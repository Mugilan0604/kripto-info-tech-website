import { useRef, useState } from 'react';
import { gsap } from '../gsap';
import { useMotion } from '../context';
import { useGsap, reveal } from '../hooks/useGsap';
import { services, servicesIntro } from '../data/content';
import PointerHeading from './PointerHeading';

export default function Services() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  useGsap(ref, still, (el, mm) => {
    el.querySelectorAll<HTMLElement>('[data-row]').forEach((r) => {
      const line = r.querySelector('[data-rule]');
      if (line) reveal(mm, r, line, { scaleX: 0 }, { scaleX: 1, duration: 1.4, ease: 'power3.out' });
      reveal(mm, r, r.querySelectorAll('[data-text]'), { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.08 });
    });
  });
  return (
    <section id="services" ref={ref} className="relative overflow-hidden bg-ivory px-5 py-24 sm:px-10 md:py-36">
      <div className="relative mx-auto max-w-[1360px]">
        <p className="kicker"><b className="mr-3 text-sky">07</b>{servicesIntro.kicker}</p>
        <PointerHeading className="display mt-5 text-[clamp(2.3rem,6vw,5.2rem)]" label={servicesIntro.heading} lines={[['Our', { t: 'Services', c: true }]]} />
        <ul className="mt-14 max-w-[1000px]">
          {services.map((s, i) => (
            <li key={s.title} data-row onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className={`relative py-7 transition-opacity duration-300 ${active !== null && active !== i ? 'opacity-40' : ''}`}>
              <span data-rule className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-blue via-coral/70 to-transparent" aria-hidden="true" />
              <div className="grid items-baseline gap-x-8 gap-y-2 sm:grid-cols-[64px_1fr]">
                <span data-text className="text-[.78rem] font-bold tracking-[.18em] text-sky">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 data-text tabIndex={0} className="text-[clamp(1.5rem,3.2vw,2.6rem)] font-extrabold leading-[1.05] tracking-[-.035em]">{s.title}</h3>
                  <p data-text className="mt-3 max-w-[52ch] text-mute">{s.desc}</p>
                </div>
              </div>
            </li>
          ))}
          <li className="relative h-px"><span data-rule className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-blue via-coral/70 to-transparent" aria-hidden="true" /></li>
        </ul>
      </div>
    </section>
  );
}
