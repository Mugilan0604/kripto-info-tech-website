import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from '../gsap';
import { useMotion } from '../context';
import { useGsap, reveal } from '../hooks/useGsap';
import { projects, portfolioIntro, type Project } from '../data/content';

const words = (s: string, coral = false) => s.split(' ').map((t) => (coral ? { t, c: true as const } : t));
import PointerHeading from './PointerHeading';
import { scrollToTarget } from '../hooks/useLenis';

function Card({ p, onOpen }: { p: Project; onOpen: (p: Project) => void }) {
  const dark = p.tone === 'dark';
  return (
    <motion.article layoutId={`card-${p.n}`} data-card className={`group relative flex flex-col overflow-hidden rounded-[32px] p-5 transition-shadow sm:p-7 ${dark ? 'scope-dark bg-night text-paper ring-1 ring-blue/25 hover:ring-blue/70' : 'bg-card text-ink ring-1 ring-line'}`}>
      <button onClick={() => onOpen(p)} className="relative block w-full overflow-hidden rounded-2xl text-left" aria-label={`Open ${p.short} details`}>
        <div className="relative aspect-[1200/640] overflow-hidden rounded-2xl bg-white">
          <img data-par src={p.image} alt={`${p.app} concept dashboard preview`} loading="lazy" className="absolute inset-x-0 top-0 h-[112%] w-full object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.045]" />
          <span className="absolute inset-0 bg-coral/0 transition-colors duration-500 group-hover:bg-coral/10" />
        </div>
        <span className="pointer-events-none absolute bottom-4 right-4 inline-flex h-11 translate-y-3 items-center gap-2 rounded-full bg-coral px-5 text-[.82rem] font-bold text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          Explore concept <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 13L13 3M5 3h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        </span>
      </button>
      <div className="flex items-start justify-between gap-4 pt-6">
        <div>
          <p className={`flex flex-wrap items-center gap-x-3 gap-y-2 text-[.7rem] font-bold uppercase tracking-[.22em] ${dark ? 'text-paper/55' : 'text-mute'}`}><span className="rounded-full bg-coral px-3 py-1 text-[.62rem] tracking-[.16em] text-white">{portfolioIntro.badge}</span>{p.category}</p>
          <h3 className="mt-2 text-[clamp(1.5rem,2.4vw,2.2rem)] font-extrabold leading-[1.05] tracking-[-.03em]">{p.short}</h3>
        </div>
        <span className="shrink-0 whitespace-nowrap text-[.8rem] font-bold tracking-[.14em] text-sky">{p.n} / 03</span>
      </div>
      <p className={`mt-3 max-w-[44ch] ${dark ? 'text-paper/65' : 'text-mute'}`}>{p.overview}</p>
      <p className={`mt-4 text-[.78rem] ${dark ? 'text-paper/45' : 'text-mute/80'}`}>{portfolioIntro.disclaimer}</p>
    </motion.article>
  );
}

function Detail({ p, onClose }: { p: Project; onClose: () => void }) {
  const dark = p.tone === 'dark';
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[80] grid place-items-center bg-night/70 p-3 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.name} layoutId={`card-${p.n}`} onClick={(e) => e.stopPropagation()} className={`max-h-[94svh] w-full max-w-[1100px] overflow-auto rounded-[32px] p-5 sm:p-9 ${dark ? 'scope-dark bg-night text-paper' : 'bg-card text-ink'}`}>
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className={`text-[.7rem] font-bold uppercase tracking-[.22em] ${dark ? 'text-paper/55' : 'text-mute'}`}>{portfolioIntro.badge} · {p.category}</p>
            <h3 className="mt-2 text-[clamp(1.8rem,4vw,3.2rem)] font-extrabold leading-[1.02] tracking-[-.035em]">{p.name}</h3>
          </div>
          <button autoFocus onClick={onClose} className={`h-11 shrink-0 rounded-full border px-5 text-[.88rem] font-semibold ${dark ? 'border-paper/30 hover:border-paper' : 'border-line hover:border-ink'}`}>Close</button>
        </div>
        <div className="mt-6 overflow-hidden rounded-2xl bg-white"><img src={p.image} alt={`${p.app} concept dashboard`} className="w-full" /></div>
        <p className={`mt-6 max-w-[70ch] text-[1.05rem] ${dark ? 'text-paper/75' : 'text-mute'}`}>{p.overview}</p>
        <h4 className={`mt-6 text-[.7rem] font-bold uppercase tracking-[.22em] ${dark ? 'text-paper/55' : 'text-mute'}`}>Key features</h4>
        <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-3 text-[.95rem]"><span className="mt-[.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />{f}</li>)}</ul>
        <h4 className={`mt-6 text-[.7rem] font-bold uppercase tracking-[.22em] ${dark ? 'text-paper/55' : 'text-mute'}`}>Testing</h4>
        <p className={`mt-2 max-w-[70ch] ${dark ? 'text-paper/75' : 'text-mute'}`}>{p.testing}</p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {p.stack.map((s) => <li key={s} className={`rounded-full border px-3.5 py-1.5 text-[.78rem] font-semibold ${dark ? 'border-paper/25' : 'border-line bg-ivory'}`}>{s}</li>)}
        </ul>
        <p className={`mt-5 text-[.82rem] ${dark ? 'text-paper/50' : 'text-mute/80'}`}>{portfolioIntro.disclaimer} It is not a completed client project.</p>
      </motion.div>
    </motion.div>
  );
}

export default function Works() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<Project | null>(null);

  useGsap(ref, still, (el, mm) => {
    el.querySelectorAll<HTMLElement>('[data-card]').forEach((c, i) => {
      reveal(mm, c, c, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', delay: (i % 2) * 0.1 });
      const img = c.querySelector('[data-par]');
      if (img) gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
  });

  return (
    <section id="works" ref={ref} className="relative -mt-8 rounded-t-[36px] bg-ivory px-5 py-24 sm:px-10 md:rounded-t-[56px] md:py-36">
      <div className="mx-auto max-w-[1360px]">
        <p className="kicker"><b className="mr-3 text-sky">01</b>{portfolioIntro.kicker}</p>
        <PointerHeading className="display mt-5 text-[clamp(2.1rem,5.4vw,4.8rem)]" label={`${portfolioIntro.line1} ${portfolioIntro.line2}`} lines={[words(portfolioIntro.line1), words(portfolioIntro.line2, true)]} />
        <p className="mt-6 max-w-[52ch] text-[1.08rem] text-mute">{portfolioIntro.note}</p>
        <div className="mt-14 grid gap-6 md:grid-cols-2 md:gap-8">
          {projects.map((p, i) => (
            <div key={p.n} className={i === 1 ? 'md:mt-24' : i === 2 ? 'md:-mt-0' : ''}>
              <Card p={p} onOpen={setOpen} />
            </div>
          ))}
          <div className="grid place-items-center rounded-[32px] border border-dashed border-line p-10 text-center md:mt-0">
            <div>
              <p className="kicker">Your project</p>
              <p className="mt-3 text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold leading-tight tracking-[-.03em]">The next case study could be yours.</p>
              <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }} className="mt-6 inline-flex h-12 items-center rounded-full bg-coral px-7 font-semibold text-white no-underline transition-transform hover:-translate-y-0.5">Start a Project</a>
            </div>
          </div>
        </div>
      </div>
      <AnimatePresence>{open && <Detail p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  );
}

