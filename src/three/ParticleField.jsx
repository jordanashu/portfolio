import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function seeded(seed) {
  const x = Math.sin(seed * 91.3458 + 47.153) * 47453.5453;
  return x - Math.floor(x);
}

export function ParticleField({ count = 120 }) {
  const pointsRef = useRef();

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const c1 = new THREE.Color('#22d3ee');
    const c2 = new THREE.Color('#3b82f6');
    const c3 = new THREE.Color('#8b5cf6');

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (seeded(i * 3 + 1) - 0.5) * 14;
      pos[i * 3 + 1] = (seeded(i * 3 + 2) - 0.5) * 10;
      pos[i * 3 + 2] = (seeded(i * 3 + 3) - 0.5) * 10;

      const selected = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
      col[i * 3] = selected.r;
      col[i * 3 + 1] = selected.g;
      col[i * 3 + 2] = selected.b;
    }

    return [pos, col];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.02;
      pointsRef.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.048}
        vertexColors
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}
