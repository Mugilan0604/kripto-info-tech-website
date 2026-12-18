import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

type Ctx = { still: boolean; large: boolean; toggleStill: () => void; toggleLarge: () => void };
const MotionCtx = createContext<Ctx>({ still: false, large: false, toggleStill: () => {}, toggleLarge: () => {} });

const read = (k: string) => { try { return localStorage.getItem(k) === '1'; } catch { return false; } };
const write = (k: string, v: boolean) => { try { localStorage.setItem(k, v ? '1' : '0'); } catch { /* ignore */ } };

export function MotionProvider({ children }: { children: ReactNode }) {
  const [still, setStill] = useState(() => document.documentElement.classList.contains('still'));
  const [large, setLarge] = useState(() => read('kit-large'));
  useEffect(() => { document.documentElement.classList.toggle('still', still); }, [still]);
  useEffect(() => { document.documentElement.classList.toggle('large', large); }, [large]);
  const toggleStill = useCallback(() => setStill((v) => { write('kit-still', !v); return !v; }), []);
  const toggleLarge = useCallback(() => setLarge((v) => { write('kit-large', !v); return !v; }), []);
  const value = useMemo(() => ({ still, large, toggleStill, toggleLarge }), [still, large, toggleStill, toggleLarge]);
  return <MotionCtx.Provider value={value}>{children}</MotionCtx.Provider>;
}
export const useMotion = () => useContext(MotionCtx);

type Ready = { ready: boolean; setReady: (v: boolean) => void };
export const ReadyCtx = createContext<Ready>({ ready: true, setReady: () => {} });
export function ReadyProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const value = useMemo(() => ({ ready, setReady }), [ready]);
  return <ReadyCtx.Provider value={value}>{children}</ReadyCtx.Provider>;
}
export const useReady = () => useContext(ReadyCtx);
