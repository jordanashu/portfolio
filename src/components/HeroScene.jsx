import { Component, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import { AICore } from '../three/AICore';
import { ParticleField } from '../three/ParticleField';

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (this.state.failed) return null;
    return this.props.children;
  }
}

function SceneRig({ mouse }) {
  useFrame((state) => {
    const targetX = mouse.current.x * 0.55;
    const targetY = mouse.current.y * 0.32 + 0.15;
    state.camera.position.x += (targetX - state.camera.position.x) * 0.045;
    state.camera.position.y += (targetY - state.camera.position.y) * 0.045;
    state.camera.lookAt(0, 0.15, 0);
  });
  return null;
}

export default function HeroScene({ isMobile = false }) {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current = {
      x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
      y: -(((e.clientY - rect.top) / rect.height) * 2 - 1),
    };
  };

  return (
    <CanvasErrorBoundary>
      <div className="w-full h-full relative" onPointerMove={handlePointerMove}>
        <Canvas
          camera={{ position: [0, 0.15, isMobile ? 5.8 : 4.9], fov: 45 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, isMobile ? 1.25 : 1.75]}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} color="#22d3ee" />
          <pointLight position={[-4, -3, -2]} intensity={2.2} color="#8b5cf6" />
          <pointLight position={[0, 0.5, 0]} intensity={2.4} color="#3b82f6" />

          <SceneRig mouse={mouse} />

          <group position={[0, 0.25, -0.5]}>
            <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.55}>
              <AICore isMobile={isMobile} />
            </Float>
          </group>

          <ParticleField count={isMobile ? 60 : 120} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
