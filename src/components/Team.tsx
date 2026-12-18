import { useRef } from 'react';
import { useMotion } from '../context';
import { useGsap, reveal } from '../hooks/useGsap';
import { team, teamIntro } from '../data/content';
import PointerHeading from './PointerHeading';

const initials = (s: string) => s.replace(/[^A-Za-z/ ]/g, '').split(/[ /]+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export default function Team() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  useGsap(ref, still, (el, mm) => {
    reveal(mm, el, el.querySelectorAll('[data-head]'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.1 });
    el.querySelectorAll<HTMLElement>('[data-member]').forEach((m, i) => {
      reveal(mm, m, m, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 1, delay: (i % 3) * 0.08, ease: 'power3.out' });
    });
  });
  return (
    <section id="team" ref={ref} className="relative scroll-mt-20 overflow-hidden bg-ivory px-5 py-24 sm:px-10 md:py-36">
      <div className="mx-auto max-w-[1360px]">
        <p data-head className="kicker"><b className="mr-3 text-sky">08</b>{teamIntro.kicker}</p>
        <div data-head><PointerHeading className="display mt-5 text-[clamp(2.3rem,6vw,5.2rem)]" label={teamIntro.heading} lines={[['Meet', { t: 'Our', c: true }, { t: 'Team', c: true }]]} /></div>
        <p data-head className="mt-6 max-w-[56ch] text-[1.15rem] leading-relaxed text-mute">{teamIntro.description}</p>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {team.map((m, i) => (
            <li key={m.role} data-member className={`${i < 3 ? 'lg:col-span-2' : 'lg:col-span-3'} ${i === team.length - 1 && team.length % 2 === 1 ? 'sm:col-span-2 lg:col-span-3' : ''} flex flex-col rounded-[28px] bg-card p-6 ring-1 ring-line transition-colors hover:ring-blue/70 sm:p-8`}>
              {m.photo ? (
                <img src={m.photo} alt={m.name ? `${m.name}, ${m.role}` : m.role} className="h-24 w-24 rounded-full object-cover" />
              ) : (
                <div className="grid h-24 w-24 place-items-center rounded-full bg-gradient-to-br from-blue to-coral text-[1.7rem] font-extrabold tracking-wide text-white" aria-hidden="true">{initials(m.role)}</div>
              )}
              {m.name && <p className="mt-6 text-[1.05rem] font-semibold text-mute">{m.name}</p>}
              <h3 className={`${m.name ? 'mt-1' : 'mt-6'} text-[clamp(1.35rem,2vw,1.75rem)] font-extrabold leading-[1.1] tracking-[-.03em]`}>{m.role}</h3>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-mute">{m.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
