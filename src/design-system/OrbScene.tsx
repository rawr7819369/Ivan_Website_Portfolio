import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

const CORE = "#8b5cf6";
const SECONDARY = "#a78bfa";
const HIGHLIGHT = "#c4b5fd";
const TEXT = "#f5f3ff";

function GlassOrb({ compact }: { compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const specks = useRef<THREE.Group>(null);
  const core = useRef<THREE.MeshStandardMaterial>(null);
  const spin = useRef(0.4);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX / window.innerWidth - 0.5;
      pointer.current.y = event.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;
    spin.current += delta * 0.16;
    group.current.rotation.y = spin.current + pointer.current.x * 0.55;
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      0.16 - pointer.current.y * 0.28,
      3,
      delta,
    );
    group.current.position.y = Math.sin(state.clock.elapsedTime * 0.75) * 0.07;
    if (specks.current) specks.current.rotation.y -= delta * 0.22;
    if (core.current) core.current.emissiveIntensity = 1.7 + Math.sin(state.clock.elapsedTime * 1.3) * 0.28;
  });

  return (
    <>
      <group ref={group}>
        <mesh>
          <sphereGeometry args={[1.16, compact ? 48 : 72, compact ? 48 : 72]} />
          <MeshTransmissionMaterial
            backside
            samples={compact ? 3 : 6}
            resolution={compact ? 192 : 384}
            transmission={1}
            thickness={1.15}
            roughness={0.12}
            ior={1.45}
            chromaticAberration={0.035}
            anisotropy={0.12}
            distortion={0.12}
            distortionScale={0.22}
            temporalDistortion={0.06}
            clearcoat={1}
            clearcoatRoughness={0.08}
            color="#efe9ff"
            attenuationColor="#6d28d9"
            attenuationDistance={0.9}
          />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.38, 32, 32]} />
          <meshStandardMaterial
            ref={core}
            color={CORE}
            emissive={CORE}
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.15, 0.15, 0.35]}>
          <torusGeometry args={[1.24, 0.011, 16, 140]} />
          <meshStandardMaterial color="#f3eeff" metalness={1} roughness={0.22} />
        </mesh>
      </group>
      <group ref={specks}>
        <mesh position={[1.72, 0.42, 0.15]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color={HIGHLIGHT} emissive={HIGHLIGHT} emissiveIntensity={2} toneMapped={false} />
        </mesh>
        <mesh position={[-1.55, -0.48, 0.35]}>
          <sphereGeometry args={[0.022, 16, 16]} />
          <meshStandardMaterial color={CORE} emissive={CORE} emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
        <mesh position={[0.35, 1.62, -0.2]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshStandardMaterial color={TEXT} emissive={TEXT} emissiveIntensity={1.5} toneMapped={false} />
        </mesh>
        <mesh rotation={[1.15, 0.2, 0.4]}>
          <torusGeometry args={[1.68, 0.004, 8, 120]} />
          <meshBasicMaterial color={SECONDARY} transparent opacity={0.45} />
        </mesh>
      </group>
    </>
  );
}

export type OrbSceneProps = {
  /** Lower geometry, transmission samples and pixel ratio for small screens. */
  compact: boolean;
  /** Stops the render loop entirely while the orb is offscreen or the tab is hidden. */
  paused: boolean;
};

/**
 * The WebGL half of the orb. Kept in its own module so three.js and drei load
 * in a separate chunk, only on routes that show the hero. Imported lazily by
 * `Orb.tsx`.
 */
export default function OrbScene({ compact, paused }: OrbSceneProps) {
  return (
    <Canvas
      dpr={[1, compact ? 1.15 : 1.5]}
      camera={{ position: [0, 0.05, 4.35], fov: 32 }}
      frameloop={paused ? "never" : "always"}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.setClearColor(0x000000, 0);
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
      }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3.5, 2.4, 4]} intensity={2.2} color="#f7f4ff" />
      <pointLight position={[-2.2, -0.6, 2.2]} intensity={12} color={CORE} distance={8} />
      <GlassOrb compact={compact} />
      <ContactShadows position={[0, -1.55, 0]} opacity={0.38} scale={8} blur={2.6} far={4} color="#000000" />
      <Environment resolution={128} frames={1} background={false}>
        <Lightformer intensity={3.2} color="#f4f0ff" position={[0, 2.2, 3]} scale={[5, 2, 1]} />
        <Lightformer form="ring" intensity={6} color={CORE} position={[-3, 0.2, 1]} scale={2.4} />
        <Lightformer form="circle" intensity={2.4} color={HIGHLIGHT} position={[2.6, -1, 2]} scale={1.6} />
      </Environment>
    </Canvas>
  );
}
