import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export type HandKind = 'human' | 'robot';
export type Pose = { index: number; others: number; thumb: number };

type FingerSpec = { x: number; z: number; lens: [number, number, number]; r: number; spread: number };

const FINGERS: Record<'index' | 'middle' | 'ring' | 'pinky', FingerSpec> = {
  index: { x: -0.34, z: 0, lens: [0.52, 0.34, 0.26], r: 0.095, spread: 0.03 },
  middle: { x: -0.115, z: 0.02, lens: [0.58, 0.4, 0.28], r: 0.1, spread: 0 },
  ring: { x: 0.115, z: 0, lens: [0.53, 0.37, 0.27], r: 0.093, spread: -0.03 },
  pinky: { x: 0.335, z: -0.03, lens: [0.42, 0.27, 0.22], r: 0.08, spread: -0.09 },
};

const PALM_W = 0.98, PALM_H = 1.05, PALM_T = 0.44;

function useMaterials(kind: HandKind) {
  return useMemo(() => {
    if (kind === 'human') {
      return {
        body: new THREE.MeshStandardMaterial({ color: '#c98259', roughness: 0.82, metalness: 0 }),
        joint: new THREE.MeshStandardMaterial({ color: '#bf774f', roughness: 0.85 }),
        nail: new THREE.MeshStandardMaterial({ color: '#e8b9a0', roughness: 0.5 }),
        dark: new THREE.MeshStandardMaterial({ color: '#c98660' }),
        chrome: new THREE.MeshStandardMaterial({ color: '#c98660' }),
        rubber: new THREE.MeshStandardMaterial({ color: '#c98660' }),
        accent: new THREE.MeshStandardMaterial({ color: '#d99a74', roughness: 0.6 }),
      };
    }
    return {
      body: new THREE.MeshPhysicalMaterial({ color: '#efece6', roughness: 0.26, metalness: 0.22, clearcoat: 1, clearcoatRoughness: 0.12 }),
      joint: new THREE.MeshStandardMaterial({ color: '#2a2f34', roughness: 0.34, metalness: 1 }),
      nail: new THREE.MeshStandardMaterial({ color: '#c9c5be', roughness: 0.3, metalness: 0.4 }),
      dark: new THREE.MeshStandardMaterial({ color: '#16191c', roughness: 0.55, metalness: 0.6 }),
      chrome: new THREE.MeshStandardMaterial({ color: '#d4d9de', roughness: 0.14, metalness: 1 }),
      rubber: new THREE.MeshStandardMaterial({ color: '#111315', roughness: 0.85, metalness: 0 }),
      accent: new THREE.MeshStandardMaterial({ color: '#ff6a3d', emissive: '#ff5a2a', emissiveIntensity: 2.2, roughness: 0.4, toneMapped: false }),
    };
  }, [kind]);
}

type Mats = ReturnType<typeof useMaterials>;

const rbCache = new Map<string, RoundedBoxGeometry>();
function rb(w: number, h: number, d: number, r: number) {
  const k = [w, h, d, r].map((n) => n.toFixed(3)).join('|');
  let g = rbCache.get(k);
  if (!g) { g = new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2.01, h / 2.01, d / 2.01)); rbCache.set(k, g); }
  return g;
}

function RobotSegment({ len, r, mats, last, children, curl, first }: { len: number; r: number; mats: Mats; last?: boolean; children?: React.ReactNode; curl: number; first?: boolean }) {
  const shellH = len * 0.84;
  return (
    <group rotation={[curl, 0, 0]}>
      {/* hinge barrel (axis along X) with pins */}
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.joint}><cylinderGeometry args={[r * 0.9, r * 0.9, r * 1.95, 24]} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2]} material={mats.chrome}><cylinderGeometry args={[r * 0.38, r * 0.38, r * 2.16, 16]} /></mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * r * 1.09, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.dark}><cylinderGeometry args={[r * 0.2, r * 0.2, r * 0.06, 12]} /></mesh>
      ))}
      {/* dark inner skeleton */}
      <mesh position={[0, len * 0.5, 0]} material={mats.dark}><cylinderGeometry args={[r * 0.62, r * 0.7, len, 14]} /></mesh>
      {/* armour shell */}
      <mesh position={[0, len * 0.5 + r * 0.12, -r * 0.08]} geometry={rb(r * 1.78, shellH, r * 1.55, r * 0.7)} material={mats.body} />
      {/* front rubber pad */}
      <mesh position={[0, len * 0.5 + r * 0.1, r * 0.74]} geometry={rb(r * 1.3, shellH * (last ? 0.9 : 0.72), r * 0.3, r * 0.14)} material={mats.rubber} />
      {/* seam line */}
      <mesh position={[0, len * 0.5 + r * 0.12, r * 0.0]} material={mats.dark}><boxGeometry args={[r * 1.84, r * 0.05, r * 1.6]} /></mesh>
      {/* side piston */}
      {!last && (
        <>
          <mesh position={[r * 0.98, len * 0.52, r * 0.15]} material={mats.chrome}><cylinderGeometry args={[r * 0.11, r * 0.11, len * 0.82, 8]} /></mesh>
          <mesh position={[-r * 0.98, len * 0.52, r * 0.15]} material={mats.dark}><cylinderGeometry args={[r * 0.08, r * 0.08, len * 0.82, 8]} /></mesh>
        </>
      )}
      {first && (
        <mesh position={[0, len * 0.18, -r * 0.88]} rotation={[0.1, 0, 0]} material={mats.joint}><boxGeometry args={[r * 1.2, len * 0.36, r * 0.12]} /></mesh>
      )}
      {last && (
        <>
          <mesh position={[0, len + r * 0.5, 0]} scale={[1, 0.8, 1]} material={mats.body}><sphereGeometry args={[r * 0.9, 20, 14]} /></mesh>
          <mesh position={[0, len + r * 0.55, r * 0.5]} scale={[1.1, 1.1, 0.5]} material={mats.rubber}><sphereGeometry args={[r * 0.55, 16, 12]} /></mesh>
          <mesh position={[0, len + r * 0.65, r * 0.72]} material={mats.accent}><sphereGeometry args={[r * 0.14, 10, 8]} /></mesh>
        </>
      )}
      <group position={[0, len + r * 0.55, 0]}>{children}</group>
    </group>
  );
}

function HumanSegment({ len, r, mats, last, children, curl }: { len: number; r: number; mats: Mats; last?: boolean; children?: React.ReactNode; curl: number }) {
  return (
    <group rotation={[curl, 0, 0]}>
      <mesh material={mats.joint}><sphereGeometry args={[r * 1.02, 20, 16]} /></mesh>
      <mesh position={[0, len / 2 + r * 0.1, 0]} material={mats.body}><capsuleGeometry args={[r * (last ? 0.92 : 1), len, 10, 20]} /></mesh>
      {last && (
        <mesh position={[0, len + r * 0.35, -r * 0.62]} scale={[0.62, 0.8, 0.28]} material={mats.nail}><sphereGeometry args={[r * 0.95, 14, 10]} /></mesh>
      )}
      <group position={[0, len + r * 0.55, 0]}>{children}</group>
    </group>
  );
}

type SegProps = { len: number; r: number; kind: HandKind; mats: Mats; last?: boolean; children?: React.ReactNode; curl: number; first?: boolean };
function Segment(p: SegProps) {
  return p.kind === 'robot' ? <RobotSegment {...p} /> : <HumanSegment {...p} />;
}

function Finger({ spec, curl, kind, mats }: { spec: FingerSpec; curl: number; kind: HandKind; mats: Mats }) {
  const [a, b, c] = spec.lens;
  return (
    <group position={[spec.x, PALM_H / 2 - 0.02, spec.z]} rotation={[0, 0, spec.spread]}>
      <Segment len={a} r={spec.r} kind={kind} mats={mats} first curl={curl * 0.85}>
        <Segment len={b} r={spec.r * 0.93} kind={kind} mats={mats} curl={curl}>
          <Segment len={c} r={spec.r * 0.86} kind={kind} mats={mats} last curl={curl * 0.7} />
        </Segment>
      </Segment>
    </group>
  );
}

function RobotForearm({ mats }: { mats: Mats }) {
  const y0 = -PALM_H / 2;
  return (
    <group>
      {/* wrist joint with glowing ring */}
      <mesh position={[0, y0 - 0.12, 0]} material={mats.joint}><cylinderGeometry args={[0.4, 0.44, 0.24, 32]} /></mesh>
      <mesh position={[0, y0 - 0.26, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.accent}><torusGeometry args={[0.45, 0.016, 8, 48]} /></mesh>
      {/* tendon pistons running along the wrist */}
      {[-0.26, 0, 0.26].map((x) => (
        <group key={x} position={[x, y0 - 0.62, 0.34]}>
          <mesh material={mats.chrome}><cylinderGeometry args={[0.028, 0.028, 0.7, 10]} /></mesh>
          <mesh position={[0, -0.2, 0]} material={mats.dark}><cylinderGeometry args={[0.05, 0.05, 0.34, 12]} /></mesh>
        </group>
      ))}
      {[-0.34, 0.34].map((x) => (
        <mesh key={x} position={[x, y0 - 0.55, -0.32]} material={mats.rubber}><cylinderGeometry args={[0.026, 0.026, 0.7, 8]} /></mesh>
      ))}
      {/* forearm shell */}
      <mesh position={[0, y0 - 1.0, 0]} material={mats.body}><cylinderGeometry args={[0.44, 0.5, 1.2, 40]} /></mesh>
      <mesh position={[0, y0 - 1.62, 0]} material={mats.joint}><cylinderGeometry args={[0.52, 0.52, 0.1, 40]} /></mesh>
      <mesh position={[0, y0 - 1.68, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.accent}><torusGeometry args={[0.525, 0.01, 8, 56]} /></mesh>
      <mesh position={[0, y0 - 3.2, 0]} material={mats.body}><cylinderGeometry args={[0.5, 0.56, 3.1, 40]} /></mesh>
      <mesh position={[0, y0 - 2.1, 0]} material={mats.dark}><cylinderGeometry args={[0.535, 0.535, 0.04, 40]} /></mesh>
    </group>
  );
}

/** A jointed hand built from primitives. Local +Y is the direction the hand points. */
export function Hand({ kind, pose, sway = 0 }: { kind: HandKind; pose: Pose; sway?: number }) {
  const mats = useMaterials(kind);
  const palmGeo = useMemo(() => new RoundedBoxGeometry(PALM_W, PALM_H, PALM_T, 6, 0.16), []);
  const wristGeo = useMemo(() => new THREE.CylinderGeometry(0.4, 0.5, 5, 28, 1), []);
  const root = useRef<THREE.Group>(null);
  useFrame(({ clock }) => {
    if (root.current && sway) root.current.rotation.z = Math.sin(clock.elapsedTime * 0.9) * 0.012 * sway;
  });
  const o = pose.others;
  const robot = kind === 'robot';
  return (
    <group ref={root}>
      {robot ? (
        <RobotForearm mats={mats} />
      ) : (
        <mesh geometry={wristGeo} position={[0, -PALM_H / 2 - 2.35, 0]} material={mats.body} />
      )}
      <mesh geometry={palmGeo} material={mats.body} />
      {robot && (
        <group>
          {/* back-of-hand dark inset panel with vents */}
          <mesh position={[0, 0.05, -PALM_T / 2 - 0.004]} geometry={rb(0.7, 0.62, 0.03, 0.06)} material={mats.joint} />
          {[-0.18, -0.06, 0.06, 0.18].map((y) => (
            <mesh key={y} position={[0, y + 0.05, -PALM_T / 2 - 0.022]} material={mats.dark}><boxGeometry args={[0.5, 0.025, 0.01]} /></mesh>
          ))}
          {/* palm: rubber pad and glowing core */}
          <mesh position={[0, 0.0, PALM_T / 2 + 0.002]} geometry={rb(0.72, 0.7, 0.04, 0.12)} material={mats.rubber} />
          <mesh position={[0, 0.02, PALM_T / 2 + 0.03]} rotation={[0, 0, 0]} material={mats.accent}><torusGeometry args={[0.1, 0.012, 8, 32]} /></mesh>
          <mesh position={[0, 0.02, PALM_T / 2 + 0.024]} material={mats.accent}><circleGeometry args={[0.035, 16]} /></mesh>
          {/* knuckle bar */}
          <mesh position={[0, PALM_H / 2 - 0.05, 0]} rotation={[0, 0, Math.PI / 2]} material={mats.joint}><cylinderGeometry args={[0.1, 0.1, PALM_W * 0.96, 20]} /></mesh>
          {/* side armour strips */}
          {[-1, 1].map((s) => (
            <mesh key={s} position={[s * (PALM_W / 2 + 0.004), 0, 0]} geometry={rb(0.04, PALM_H * 0.8, PALM_T * 0.7, 0.02)} material={mats.dark} />
          ))}
        </group>
      )}
      <Finger spec={FINGERS.index} curl={pose.index} kind={kind} mats={mats} />
      <Finger spec={FINGERS.middle} curl={o * 1.0} kind={kind} mats={mats} />
      <Finger spec={FINGERS.ring} curl={o * 1.04} kind={kind} mats={mats} />
      <Finger spec={FINGERS.pinky} curl={o * 1.08} kind={kind} mats={mats} />
      <group position={[-PALM_W / 2 + 0.04, -0.28, 0.06]} rotation={[0.25, 0.1, 0.95 - pose.thumb * 0.7]}>
        <Segment len={0.36} r={0.115} kind={kind} mats={mats} first curl={0.2 + pose.thumb * 0.5}>
          <Segment len={0.3} r={0.1} kind={kind} mats={mats} curl={0.1 + pose.thumb * 0.7}>
            <Segment len={0.2} r={0.088} kind={kind} mats={mats} last curl={0.1 + pose.thumb * 0.3} />
          </Segment>
        </Segment>
      </group>
    </group>
  );
}

/** Index finger tip offset in the hand's local space (hand scale 1). Used to line fingertips up. */
export const INDEX_TIP = { x: FINGERS.index.x, y: PALM_H / 2 - 0.02 + 0.52 + 0.34 + 0.26 + 0.095 * 3 };
