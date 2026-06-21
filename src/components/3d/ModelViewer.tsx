"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls, Stage } from "@react-three/drei";
import { Suspense, useState, useEffect } from "react";

// Placeholder procedural mechanical part
function PlaceholderPart({ wireframe }: { wireframe: boolean }) {
  return (
    <group>
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[2, 2, 1, 32]} />
        <meshStandardMaterial
          color={wireframe ? "#ffffff" : "#444444"}
          metalness={0.8}
          roughness={0.2}
          wireframe={wireframe}
        />
      </mesh>
      {/* Teeth for the gear */}
      {Array.from({ length: 12 }).map((_, i) => (
        <mesh key={i} position={[Math.cos((i * Math.PI) / 6) * 2, 0, Math.sin((i * Math.PI) / 6) * 2]} rotation={[0, (-i * Math.PI) / 6, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.5, 1, 0.8]} />
          <meshStandardMaterial
             color={wireframe ? "#ffffff" : "#444444"}
             metalness={0.8}
             roughness={0.2}
             wireframe={wireframe}
          />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 1.2, 32]} />
        <meshStandardMaterial color="#222222" />
      </mesh>
    </group>
  );
}

interface ModelViewerProps {
  modelPath?: string;
  blueprintMode?: boolean;
}

export function ModelViewer({ modelPath, blueprintMode = false }: ModelViewerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-full h-full bg-[#050505] flex items-center justify-center text-xs text-[#A0A0A0]">Loading 3D Viewer...</div>;

  return (
    <div className="relative w-full h-full bg-[#050505] border border-[var(--color-border)] rounded-xl overflow-hidden group">
      <Canvas shadows camera={{ position: [5, 5, 5], fov: 45 }}>
        <Suspense fallback={null}>
          <Stage environment="city" intensity={0.5}>
             {/* If modelPath is provided we would use useGLTF(modelPath), but using placeholder for now */}
            <PlaceholderPart wireframe={blueprintMode} />
          </Stage>
          <OrbitControls autoRotate autoRotateSpeed={0.5} enableZoom={true} makeDefault />
        </Suspense>
      </Canvas>
      <div className="absolute top-4 left-4 pointer-events-none">
        <div className="text-[10px] uppercase tracking-widest text-[#A0A0A0] font-mono mb-1">Interactive Viewer</div>
        <div className="text-xs text-[#FFFFFF] flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          {blueprintMode ? "Blueprint Mode" : "Render Mode"}
        </div>
      </div>
      <div className="absolute bottom-4 right-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="text-[10px] uppercase tracking-widest text-[#A0A0A0] font-mono bg-[#111111] px-3 py-1 rounded-full border border-[var(--color-border)]">
          Drag to Orbit • Scroll to Zoom
        </div>
      </div>
    </div>
  );
}
