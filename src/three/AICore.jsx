import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function seeded(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function AICore({ isMobile = false }) {
  const outerSphereRef = useRef();
  const innerCoreRef = useRef();
  const ringRef = useRef();
  const secondaryRingRef = useRef();
  const particlesRef = useRef();

  const particleCount = isMobile ? 80 : 180;
  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 1.9 + seeded(i * 3 + 1) * 1.4;
      const theta = seeded(i * 3 + 2) * Math.PI * 2;
      const phi = Math.acos(seeded(i * 3 + 3) * 2 - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    return positions;
  }, [particleCount]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (outerSphereRef.current) {
      outerSphereRef.current.rotation.y += delta * 0.18;
      outerSphereRef.current.rotation.x = Math.sin(time * 0.25) * 0.14;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.y -= delta * 0.3;
      innerCoreRef.current.rotation.z += delta * 0.14;
      const scale = 1 + Math.sin(time * 2.1) * 0.045;
      innerCoreRef.current.scale.set(scale, scale, scale);
    }

    if (ringRef.current) {
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.45) * 0.08;
      ringRef.current.rotation.y += delta * 0.25;
    }

    if (secondaryRingRef.current) {
      secondaryRingRef.current.rotation.x = -Math.PI / 4;
      secondaryRingRef.current.rotation.z += delta * 0.16;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.06;
    }
  });

  return (
    <group>
      {/* Inner AI Icosahedron Lattice */}
      <mesh ref={innerCoreRef}>
        <icosahedronGeometry args={[0.92, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#3b82f6"
          emissiveIntensity={1.6}
          roughness={0.2}
          metalness={0.85}
          wireframe
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Subtle Core Glow Sphere */}
      <mesh>
        <sphereGeometry args={[0.62, 24, 24]} />
        <meshStandardMaterial
          color="#080b14"
          emissive="#3b82f6"
          emissiveIntensity={0.85}
          roughness={0.25}
          metalness={0.9}
        />
      </mesh>

      {/* Outer Holographic Dodecahedron Cage */}
      <mesh ref={outerSphereRef}>
        <dodecahedronGeometry args={[1.62, 1]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#6366f1"
          emissiveIntensity={0.55}
          roughness={0.15}
          metalness={0.9}
          wireframe
          transparent
          opacity={0.55}
        />
      </mesh>

      {/* Orbital Ring 1 — Cyan */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.08, 0.018, 12, 96]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={1.6}
          roughness={0.2}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Orbital Ring 2 — Violet */}
      <mesh ref={secondaryRingRef}>
        <torusGeometry args={[2.32, 0.014, 12, 96]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#8b5cf6"
          emissiveIntensity={1.35}
          roughness={0.2}
          transparent
          opacity={0.75}
        />
      </mesh>

      {/* Orbiting Neural Nodes */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          color="#60a5fa"
          transparent
          opacity={0.8}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
}
