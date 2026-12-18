import { useEffect } from 'react';
import { MotionProvider, ReadyProvider, useMotion, useReady } from './context';
import Preloader from './components/Preloader';
import { useLenis } from './hooks/useLenis';
import { ScrollTrigger } from './gsap';
import Header from './components/Header';
import Hero from './components/Hero';
import Works from './components/Works';
import About from './components/About';
import { StoryOne, StoryTwo, StoryThree, StoryFour } from './components/Story';
import Services from './components/Services';
import Team from './components/Team';
import Contact from './components/Contact';

function Page() {
  const { still } = useMotion();
  const { ready } = useReady();
  useLenis(still);
  useEffect(() => { if (ready) setTimeout(() => ScrollTrigger.refresh(), 100); }, [ready]);
  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    window.addEventListener('load', r);
    document.fonts?.ready.then(r);
    return () => window.removeEventListener('load', r);
  }, []);
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-ivory">Skip to main content</a>
      <Preloader />
      <Header />
      <main id="main">
        <Hero />
        <Works />
        <About />
        <StoryOne />
        <StoryTwo />
        <StoryThree />
        <StoryFour />
        <Services />
        <Team />
        <Contact />
      </main>
    </>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <ReadyProvider>
        <Page />
      </ReadyProvider>
    </MotionProvider>
  );
}
