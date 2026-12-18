import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useMotion } from '../context';
import { scrollToTarget, getLenis } from '../hooks/useLenis';
import { company, nav, contact } from '../data/content';

function Brand({ light = false }: { light?: boolean }) {
  const letters = company.short.toUpperCase().split('');
  const hi = Math.max(0, letters.indexOf('I'));
  return (
    <a href="#top" onClick={(e) => { e.preventDefault(); scrollToTarget(0); }} className="flex items-center gap-3 no-underline" aria-label={`${company.name} â€“ top`}>
      <img src="/favicon.png" alt="" width={44} height={44} className="logo-blend h-11 w-11 shrink-0 object-contain" />
      <b className={`text-[1.2rem] font-extrabold tracking-[.34em] -mr-[.34em] ${light ? 'text-paper' : 'text-ink'}`}>
        {letters.map((c, i) => <span key={i} className={i === hi ? 'text-accent' : ''}>{c}</span>)}
      </b>
      <span className={`hidden text-[.78rem] font-medium sm:inline ${light ? 'text-paper/60' : 'text-mute'}`}>{company.rest}</span>
    </a>
  );
}

const round = 'grid h-[42px] w-[42px] place-items-center rounded-full border border-line bg-card/70 text-[.82rem] font-bold transition-colors hover:border-ink';

export default function Header() {
  const { still } = useMotion();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const on = () => setStuck(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);
  const wasOpen = useRef(false);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; if (open) getLenis()?.stop(); else getLenis()?.start(); if (!open && wasOpen.current) menuBtn.current?.focus({ preventScroll: true }); wasOpen.current = open; }, [open]);

  const go = (href: string) => { setOpen(false); setTimeout(() => scrollToTarget(href), 80); };

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background,box-shadow] duration-300 ${stuck ? 'bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_var(--color-line)]' : ''}`}>
        <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-3 px-5 py-4 sm:px-10 sm:py-5">
          <Brand />
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }} className="hidden h-[44px] items-center rounded-full border border-blue/40 bg-card/70 px-5 text-[.9rem] font-semibold no-underline transition-colors hover:border-ink md:inline-flex">Contact us</a>
            <button ref={menuBtn} className="flex h-[44px] items-center gap-2.5 rounded-full bg-ink px-5 text-[.9rem] font-semibold text-ivory transition-colors hover:bg-coral hover:text-white" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
              Menu
              <svg width="18" height="11" viewBox="0 0 20 12" aria-hidden="true"><path d="M1 1.5h18M1 10.5h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu" role="dialog" aria-modal="true" aria-label="Site menu"
            data-lenis-prevent className="scope-dark fixed inset-0 z-[70] flex flex-col overflow-auto overscroll-contain bg-night text-paper"
            initial={{ clipPath: 'inset(0 0 100% 0 round 0 0 40px 40px)' }}
            animate={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)' }}
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 40px 40px)' }}
            transition={{ duration: still ? 0.01 : 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="mx-auto flex w-full max-w-[1560px] items-center justify-between px-5 py-4 sm:px-10 sm:py-5">
              <Brand light />
              <button autoFocus className="h-[44px] rounded-full border border-paper/30 px-5 text-[.9rem] font-semibold hover:border-paper" onClick={() => setOpen(false)}>Close</button>
            </div>
            <nav aria-label="Main" className="mx-auto my-auto w-full max-w-[1240px] px-5 py-8 sm:px-10">
              <ul>
                {nav.map((n, i) => (
                  <motion.li key={n.href} initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: still ? 0 : 0.25 + i * 0.07, duration: still ? 0.01 : 0.7, ease: [0.16, 1, 0.3, 1] }}>
                    <a href={n.href} onClick={(e) => { e.preventDefault(); go(n.href); }} className="group flex items-baseline gap-5 py-1.5 text-[clamp(2rem,min(7vw,10svh),5.5rem)] font-extrabold leading-[1.08] tracking-[-.04em] text-paper/50 no-underline transition-colors hover:text-accent focus-visible:text-accent">
                      <small className="translate-y-[-.9em] text-[.75rem] font-bold tracking-[.2em] text-sky">{String(i + 1).padStart(2, '0')}</small>{n.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <p className="mx-auto flex w-full max-w-[1240px] flex-wrap gap-x-8 gap-y-3 px-5 pb-9 text-[.95rem] font-semibold text-paper/60 sm:px-10">
              <a href={`mailto:${contact.email}`} className="no-underline transition-colors hover:text-accent">{contact.email}</a>
              <a href={contact.whatsapp} target="_blank" rel="noopener" className="no-underline transition-colors hover:text-accent">WhatsApp</a>
              <a href={contact.linkedin} target="_blank" rel="noopener" className="no-underline transition-colors hover:text-accent">LinkedIn</a>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


