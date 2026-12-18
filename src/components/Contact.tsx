import { useRef, useState, type FormEvent } from 'react';
import { gsap } from '../gsap';
import { useMotion } from '../context';
import { useGsap, reveal } from '../hooks/useGsap';
import { scrollToTarget } from '../hooks/useLenis';
import { company, contact, contactSection, footer } from '../data/content';
import PointerHeading from './PointerHeading';

const field = 'w-full text-ellipsis rounded-3xl font-normal normal-case tracking-normal border border-paper/20 bg-paper/5 px-5 text-[1.2rem] leading-tight text-paper placeholder:text-paper/40 focus:border-coral focus:outline-none focus:ring-4 focus:ring-coral/20';
const label = 'grid content-start gap-2.5 text-[.9rem] font-bold uppercase tracking-[.14em] text-paper/75';
const ctl = 'h-[64px] ';
const sel = 'select-arrow pr-12 ';
const opt = '[&>option]:bg-night [&>option]:text-paper';

const MAX = 500;
const words = (s: string, coral = false) => s.split(' ').map((t) => (coral ? { t, c: true as const } : t));

export default function Contact() {
  const { still } = useMotion();
  const ref = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [mailto, setMailto] = useState('');
  const [msg, setMsg] = useState('');
  useGsap(ref, still, (el, mm) => {
    reveal(mm, el, el.querySelectorAll('[data-rise]'), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out', stagger: 0.1 });
  });
  void gsap;
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending') return;
    const form = e.currentTarget;
    const f = new FormData(form);
    const subject = `Project enquiry from ${f.get('name')}`;
    const fields = {
      'Full name': f.get('name'), Company: f.get('company') || '-', Email: f.get('email'), Phone: f.get('phone') || '-',
      'Project type': f.get('type') || '-', Requirements: f.get('message'),
    };
    setMailto(`mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(Object.entries(fields).map(([k, v]) => `${k}: ${v}`).join('\n'))}`);
    setStatus('sending');
    const ctrl = new AbortController();
    const timer = window.setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...fields, _subject: subject, _replyto: f.get('email'), _template: 'table', _honey: f.get('_honey') || '' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === 'false' || data.success === false) throw new Error('send failed');
      setStatus('sent');
      form.reset();
      setMsg('');
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timer);
    }
  };
  const go = (href: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToTarget(href); };

  return (
    <section id="contact" ref={ref} className="scope-dark relative -mt-8 rounded-t-[36px] bg-night px-5 pb-10 pt-24 text-paper sm:px-10 md:rounded-t-[56px] md:pt-36">
      <div className="mx-auto grid max-w-[1360px] gap-14 md:grid-cols-[1.05fr_1fr] md:gap-20">
        <div className="md:order-2">
          <p data-rise className="kicker !text-paper/60"><b className="mr-3 text-accent">09</b>{contactSection.kicker}</p>
          <div data-rise><PointerHeading handSize={1.35} className="display mt-5 text-[clamp(2.4rem,6.4vw,5.6rem)]" label={contactSection.headingLabel} lines={[words(contactSection.line1), words(contactSection.line2, true)]} /></div>
          <p data-rise className="mt-6 max-w-[48ch] text-[1.25rem] leading-relaxed text-paper/75">{contactSection.description}</p>
          <a data-rise href={`mailto:${contact.email}`} className="mt-9 inline-block border-b-2 border-coral pb-1 text-[clamp(1.3rem,3vw,2.2rem)] font-extrabold tracking-[-.025em] no-underline hover:text-accent">{contact.email}</a>
          <ul data-rise className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[1.1rem] font-semibold text-paper/70">
            <li><a href={contact.whatsapp} target="_blank" rel="noopener" className="no-underline hover:text-paper">WhatsApp: {contact.whatsappDisplay}</a></li>
            <li><a href={contact.linkedin} target="_blank" rel="noopener" className="no-underline hover:text-paper">LinkedIn: {contact.linkedinDisplay}</a></li>
          </ul>
          <p data-rise className="mt-8 max-w-[48ch] text-[1.2rem] font-semibold text-paper/90">{contactSection.closing}</p>
        </div>
        <form data-rise onSubmit={submit} className="relative z-20 grid content-start gap-y-5 md:order-1" aria-label="Project enquiry">
          <label className={label}>Full Name<input className={ctl + field} name="name" required autoComplete="name" /></label>
          <label className={label}>Company Name<input className={ctl + field} name="company" autoComplete="organization" /></label>
          <label className={label}>Email Address<input className={ctl + field} name="email" type="email" required autoComplete="email" /></label>
          <label className={label}>Phone Number<input className={ctl + field} name="phone" type="tel" autoComplete="tel" /></label>
          <label className={`${label}`}>Project Type
            <select className={`${ctl}${sel}${field} ${opt}`} name="type" defaultValue="">
              <option value="" disabled hidden>Select a type</option>
              {contactSection.projectTypes.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <label className={`${label}`}>Project Requirements<textarea className={`${field} min-h-[200px] resize-y py-4`} name="message" required maxLength={MAX} value={msg} onChange={(e) => setMsg(e.target.value.slice(0, MAX))} placeholder="What do you want to build or test?" /><span className="text-right text-[.85rem] font-semibold normal-case tracking-normal text-paper/55" aria-live="polite">{msg.length} / {MAX} characters</span></label>
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
          <button type="submit" disabled={status === 'sending'} className="mt-1 disabled:opacity-60 inline-flex h-[68px] items-center justify-center rounded-full bg-coral px-8 text-[1.25rem] font-semibold text-white transition-transform hover:-translate-y-0.5">{status === 'sending' ? 'Sending…' : contactSection.submit}</button>
          <p role="status" aria-live="polite" className={`min-h-[1.4em] text-[1rem] ${status === 'error' ? 'text-accent' : 'text-paper/70'}`}>
            {status === 'sent' && contactSection.success}
            {status === 'error' && <>{contactSection.error} <a href={mailto} className="font-semibold underline underline-offset-4">Email us instead.</a></>}
          </p>
        </form>
      </div>

      <footer className="mx-auto mt-24 max-w-[1360px] border-t border-paper/15 pt-10 text-[1.05rem] leading-relaxed text-paper/70">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <p className="text-[1.2rem] font-extrabold tracking-[.2em] text-paper">{company.name}</p>
            <p className="mt-3 max-w-[36ch]">{company.tagline}</p>
          </div>
          <div>
            <p className="text-[.8rem] font-bold uppercase tracking-[.2em] text-paper/55">Quick Links</p>
            <ul className="mt-4 grid gap-2">
              {footer.quickLinks.map((l) => <li key={l.href + l.label}><a href={l.href} onClick={go(l.href)} className="no-underline hover:text-paper">{l.label}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-[.8rem] font-bold uppercase tracking-[.2em] text-paper/55">Services</p>
            <ul className="mt-4 grid gap-2">
              {footer.services.map((s) => <li key={s}><a href="#services" onClick={go('#services')} className="no-underline hover:text-paper">{s}</a></li>)}
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-x-10 gap-y-3 border-t border-paper/10 pt-6 text-[.95rem] text-paper/60">
          <p>{footer.copyright}</p>
          <p className="max-w-[62ch]">Portfolio projects shown on this site are demo and concept projects built to show our capabilities. They are not completed client engagements.</p>
        </div>
      </footer>
    </section>
  );
}
