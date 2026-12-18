import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Hand, INDEX_TIP, type Pose } from './Hand';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { makeGlowTexture } from './glow';

export type Variant = 'hero' | 'rise' | 'pointUp' | 'side';
export type Progress = { v: number };

const POINTING: Pose = { index: 0.06, others: 1.38, thumb: 0.62 };
const OPEN: Pose = { index: 0.14, others: 0.22, thumb: 0.15 };
const ease = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

function Lights() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pm = new THREE.PMREMGenerator(gl);
    const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    (scene as any).environmentIntensity = 0.55;
    return () => { scene.environment = null; env.dispose(); pm.dispose(); };
  }, [gl, scene]);
  return (
    <>
      <hemisphereLight args={['#ffffff', '#d8c9b6', 1.0]} />
      <directionalLight position={[3.5, 4.5, 5]} intensity={2.5} />
      <directionalLight position={[-4, 1.5, -3]} intensity={1.8} color="#ff7a4a" />
      <directionalLight position={[0, -3, 3]} intensity={0.55} color="#ffd9bd" />
    </>
  );
}

function GlowLine({ gap, strength }: { gap: number; strength: number }) {
  const tex = useMemo(() => makeGlowTexture(), []);
  const core = useRef<THREE.Mesh>(null);
  const sprite = useRef<THREE.Sprite>(null);
  useFrame(({ clock }) => {
    const pulse = 0.8 + Math.sin(clock.elapsedTime * 2.4) * 0.2;
    if (core.current) {
      core.current.scale.set(Math.max(0.001, gap), 1, 1);
      (core.current.material as THREE.MeshBasicMaterial).opacity = strength * pulse;
    }
    if (sprite.current) {
      const s = (0.55 + gap * 0.5) * (0.9 + pulse * 0.25);
      sprite.current.scale.set(s * 2, s * 1.3, 1);
      (sprite.current.material as THREE.SpriteMaterial).opacity = strength * 0.9;
    }
  });
  return (
    <group position={[0, 0, 0.35]}>
      <mesh ref={core}>
        <boxGeometry args={[1, 0.014, 0.014]} />
        <meshBasicMaterial color="#ff7a45" transparent toneMapped={false} />
      </mesh>
      <sprite ref={sprite}>
        <spriteMaterial map={tex} transparent depthWrite={false} blending={THREE.AdditiveBlending} toneMapped={false} />
      </sprite>
    </group>
  );
}

function HeroRig({ progress, still }: { progress: Progress; still: boolean }) {
  const { viewport, pointer } = useThree();
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);
  const [line, setLine] = useState({ gap: 1, strength: 0 });
  const s = Math.min(1.6, viewport.width / 7.4);
  const tipX = INDEX_TIP.y * s;
  const tipY = -INDEX_TIP.x * s;
  useFrame(() => {
    const e = ease(progress.v);
    const gapFinal = 0.34 * s;
    const gap = gapFinal + (1 - e) * (viewport.width * 0.5);
    const out = (1 - e) * (viewport.width * 0.55);
    if (left.current) left.current.position.set(-gap / 2 - tipX - out, -tipY + Math.sin(performance.now() / 1400) * 0.02 * s * (still ? 0 : 1), 0);
    if (right.current) right.current.position.set(gap / 2 + tipX + out, -tipY + Math.cos(performance.now() / 1600) * 0.02 * s * (still ? 0 : 1), 0);
    if (root.current) {
      root.current.rotation.y += (pointer.x * 0.16 - root.current.rotation.y) * 0.06;
      root.current.rotation.x += (-pointer.y * 0.08 - root.current.rotation.x) * 0.06;
    }
    const g = gapFinal + (1 - e) * 0.0;
    setLine((p) => (Math.abs(p.gap - g) > 0.002 || Math.abs(p.strength - e) > 0.01 ? { gap: g, strength: e } : p));
  });
  return (
    <group ref={root}>
      <group ref={left} scale={[s, s, s]}>
        <group rotation={[0, 0, -Math.PI / 2]}>
          <group rotation={[0, -0.95, 0]}>
            <Hand kind="human" pose={POINTING} sway={still ? 0 : 1} />
          </group>
        </group>
      </group>
      <group ref={right} scale={[-s, s, s]}>
        <group rotation={[0, 0, -Math.PI / 2]}>
          <group rotation={[0, -0.95, 0]}>
            <Hand kind="robot" pose={POINTING} sway={still ? 0 : 1} />
          </group>
        </group>
      </group>
      <GlowLine gap={line.gap} strength={line.strength} />
    </group>
  );
}

function SingleRig({ variant, progress, still }: { variant: Exclude<Variant, 'hero'>; progress: Progress; still: boolean }) {
  const { viewport, pointer } = useThree();
  const g = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Group>(null);
  const s = Math.min(1.7, Math.max(0.7, viewport.width / 5.2));
  useFrame(() => {
    if (!g.current) return;
    const e = ease(progress.v);
    const w = viewport.width, h = viewport.height;
    if (variant === 'rise') {
      g.current.position.set(w * 0.06, -h / 2 - 1.2 * s + e * (h * 0.58 + 1.0 * s), 0);
      g.current.rotation.z = -0.05;
    } else if (variant === 'pointUp') {
      g.current.position.set(w * 0.22, -h / 2 - 0.4 * s + e * (h * 0.46), 0);
      g.current.rotation.z = 0.28;
    } else {
      g.current.position.set(w / 2 + 2.2 * s - e * 3.2 * s, 0, 0);
      g.current.rotation.z = 0;
    }
    if (inner.current && !still) {
      inner.current.rotation.y += ((variant === 'side' ? -0.85 : -0.7) + pointer.x * 0.2 - inner.current.rotation.y) * 0.05;
    }
  });
  const isSide = variant === 'side';
  return (
    <group ref={g} scale={[isSide ? -s : s, s, s]}>
      <group rotation={[0, 0, isSide ? -Math.PI / 2 : 0]}>
        <group ref={inner} rotation={[0, -0.7, 0]}>
          <Hand kind="robot" pose={variant === 'rise' ? OPEN : POINTING} sway={still ? 0 : 1} />
        </group>
      </group>
    </group>
  );
}

function Scene({ variant, progress, still }: { variant: Variant; progress: Progress; still: boolean }) {
  return (
    <>
      <Lights />
      {variant === 'hero' ? <HeroRig progress={progress} still={still} /> : <SingleRig variant={variant} progress={progress} still={still} />}
    </>
  );
}

export default function HandScene({ variant, progress, still, className = '', eager = false }: { variant: Variant; progress: Progress; still: boolean; className?: string; eager?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);
  const [seen, setSeen] = useState(eager);
  useEffect(() => {
    if (!box.current || !('IntersectionObserver' in window)) { setNear(true); setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { setNear(e.isIntersecting); if (e.isIntersecting) setSeen(true); }, { rootMargin: '30% 0px 30% 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={box} className={className} aria-hidden="true">
      {seen && (
        <Canvas
          dpr={[1, 1.75]}
          camera={{ position: [0, 0, 7.5], fov: 32 }}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          frameloop={still || !near ? 'demand' : 'always'}
          style={{ pointerEvents: 'none' }}
        >
          <Scene variant={variant} progress={progress} still={still} />
        </Canvas>
      )}
    </div>
  );
}


