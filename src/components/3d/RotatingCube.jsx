import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, Stars } from '@react-three/drei';

/**
 * 3D Mesh demonstrating Fundamental #3:
 * Position [x, y, z], Rotation [x, y, z] in radians, and Scale [x, y, z]
 */
function TransformMesh({ mode }) {
  const meshRef = useRef();

  // Define transformations according to the 4 mini-challenges
  let position = [0, 0, 0];
  let rotation = [0, 0, 0];
  let scale = [1, 1, 1];

  if (mode === 'position') {
    // Challenge A: Move to (X=+2, Y=+1, Z=0)
    position = [2, 1, 0];
  } else if (mode === 'rotation') {
    // Challenge B: Rotate 45 degrees around Y axis (Math.PI / 4)
    rotation = [0, Math.PI / 4, 0];
  } else if (mode === 'scale') {
    // Challenge C: Scale 1.5x on all axes
    scale = [1.5, 1.5, 1.5];
  } else if (mode === 'combined') {
    // Challenge D: Combine all three transformations!
    position = [2, 1, 0];
    rotation = [0, Math.PI / 4, 0];
    scale = [1.5, 1.5, 1.5];
  }

  // Subtle continuous spin so you can still observe depth
  useFrame((state, delta) => {
    if (meshRef.current && mode === 'default') {
      meshRef.current.rotation.x += delta * 0.4;
      meshRef.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial 
        color="#6c63ff" 
        roughness={0.25} 
        metalness={0.65} 
      />
    </mesh>
  );
}

/**
 * Interactive 3D Lab Playground
 */
export default function RotatingCube() {
  const [mode, setMode] = useState('combined');

  const challenges = [
    { id: 'default', label: 'Default (0,0,0)' },
    { id: 'position', label: 'A: Position [2, 1, 0]' },
    { id: 'rotation', label: 'B: Rotation [0, π/4, 0]' },
    { id: 'scale', label: 'C: Scale [1.5, 1.5, 1.5]' },
    { id: 'combined', label: 'D: Combined (Pos + Rot + Scale)' },
  ];

  return (
    <div className="w-full rounded-2xl bg-[var(--container-color)] border border-[var(--border-color)] p-6 shadow-lg">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-base font-semibold text-[var(--title-color)]">
            🧪 3D Fundamentals Lab: Position, Rotation & Scale
          </h3>
          <p className="text-xs text-[var(--text-color-light)]">
            Select a mode or <strong className="text-[var(--first-color)]">click & drag with your mouse</strong> to freely rotate the camera!
          </p>
        </div>

        {/* Buttons for Mini-Challenges */}
        <div className="flex flex-wrap gap-2">
          {challenges.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setMode(c.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer transition ${
                mode === c.id
                  ? 'bg-[var(--first-color)] text-white shadow-md'
                  : 'bg-[var(--input-color)] text-[var(--title-color)] hover:bg-[var(--border-color)]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Canvas with axes reference grid */}
      <div className="h-72 w-full rounded-xl bg-slate-950/20 border border-[var(--border-color)] overflow-hidden relative">
        <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
          {/* 🌕 General lighting */}
          <ambientLight intensity={0.7} />

          {/* ☀️ Main directional light */}
          <directionalLight
            position={[5, 5, 5]}
            intensity={1.5}
          />

          {/* 🟣 Purple point light */}
          <pointLight
            position={[-4, -2, 2]}
            intensity={0.8}
            color="#a78bfa"
          />

          {/* ✨ Floating particles */}
          <Sparkles
            count={150}
            scale={6}
            size={2}
            speed={0.4}
          />

          {/* 🌌 Background stars */}
          <Stars
            radius={20}
            depth={10}
            count={1000}
            factor={3}
            saturation={0}
            fade
            speed={0.5}
          />

          {/* 🪐 Floating object */}
          <Float
            speed={2}
            rotationIntensity={1}
            floatIntensity={1}
          >
            <TransformMesh mode={mode} />
          </Float>

          {/* 🖱️ Mouse camera control */}
          <OrbitControls enableZoom={true} />
        </Canvas>

        {/* Coordinate Badge in Corner */}
        <div className="absolute bottom-3 left-3 rounded-md bg-black/60 backdrop-blur-xs px-2.5 py-1 text-[11px] font-mono text-white">
          Active: <span className="text-[var(--first-color-lighter)]">{mode.toUpperCase()}</span>
        </div>
      </div>
    </div>
  );
}
