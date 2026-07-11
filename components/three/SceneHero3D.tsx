"use client";

import { useRef, useMemo, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float } from "@react-three/drei";
import { EffectComposer, DepthOfField } from "@react-three/postprocessing";
import { Perf } from "r3f-perf";
import * as THREE from "three";

// --- Glass Ribbon Component ---
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function GlassRibbon({ curvePoints, speed = 1, floatIntensity = 0.5, rotationIntensity = 0.5, ...props }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const curve = useMemo(() => {
    const points = curvePoints.map((p: number[]) => new THREE.Vector3(...p));
    return new THREE.CatmullRomCurve3(points);
  }, [curvePoints]);

  return (
    <Float speed={speed} rotationIntensity={rotationIntensity} floatIntensity={floatIntensity}>
      <mesh ref={meshRef} {...props}>
        <tubeGeometry args={[curve, 64, 0.5, 8, false]} />
        <meshPhysicalMaterial 
          color="#050505"
          emissive="#000000"
          roughness={0.2}
          metalness={0.8}
          transmission={0.9} 
          thickness={0.5}
          ior={1.5}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

// --- Luxury Particles Component (Toned Down for V4) ---
function LuxuryParticles({ count = 1000 }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const { positions } = useMemo(() => {
    // We only need positions, phases removed for simplified gentle rotation
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 5;
    }
    return { positions };
  }, [count]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    // Slower, dust-like movement
    const time = clock.getElapsedTime() * 0.02; 
    pointsRef.current.rotation.y = time;
    pointsRef.current.rotation.x = time * 0.5;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.03} // Smaller particles
        color="#D4AF37" 
        transparent
        opacity={0.3} // Lower opacity for subtlety
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

// --- Mouse Parallax + Idle Drift Rig ---
function CameraRig() {
  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    // Idle drift: very slow sine wave movement
    const idleX = Math.sin(time * 0.2) * 0.5;
    const idleY = Math.cos(time * 0.15) * 0.5;
    
    // Target combines pointer (parallax) and idle drift
    const targetX = (state.pointer.x * 2) + idleX;
    const targetY = (state.pointer.y * 2) + idleY;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.02);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.02);
    state.camera.lookAt(0, 0, 0);
  });
  return null;
}

// --- Main 3D Scene ---
export default function SceneHero3D({ debug = false }: { debug?: boolean }) {
  const [isMobile, setIsMobile] = useState(true); 
  const [particleCount, setParticleCount] = useState(150);

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setIsMobile(width < 768);
      
      if (width > 1200) setParticleCount(600); // Toned down from 800
      else if (width > 768) setParticleCount(300);
      else setParticleCount(150);
    };
    
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (isMobile) {
    return (
      <div className="absolute inset-0 bg-matte-black bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.15),_transparent_70%)] animate-pulse transition-opacity duration-1000" />
    );
  }

  return (
    <div className="absolute inset-0 z-0 bg-matte-black pointer-events-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(26,26,26,1)_0%,_rgba(5,5,5,1)_100%)] opacity-80" />
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 2]}
        gl={{ powerPreference: "high-performance", antialias: true }}
      >
        {debug && <Perf position="top-left" />}
        
        <color attach="background" args={["#000000"]} />
        <fog attach="fog" args={["#050505", 5, 20]} />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1.5} color="#D4AF37" />
        <pointLight position={[-5, -5, -5]} intensity={2.0} color="#B76E79" />

        {/* Geometry Layers (Desynchronized) */}
        <GlassRibbon 
          curvePoints={[ [-5, -2, -2], [-2, 2, 0], [2, -1, 1], [5, 3, -1] ]} 
          position={[0, 0, 0]}
          speed={0.8}
          floatIntensity={0.6}
          rotationIntensity={0.4}
        />
        <GlassRibbon 
          curvePoints={[ [-6, 3, 1], [-1, -3, -1], [3, 2, 0], [6, -2, -2] ]} 
          position={[0, 0, -2]}
          rotation={[0, 0.5, 0]}
          speed={1.2}
          floatIntensity={0.3}
          rotationIntensity={0.7}
        />

        {/* Particles */}
        <LuxuryParticles count={particleCount} />

        {/* Post Processing: Subtle Depth of Field */}
        <EffectComposer disableNormalPass>
          <DepthOfField 
            focusDistance={0.02} 
            focalLength={0.1} 
            bokehScale={2} 
            height={480} 
          />
        </EffectComposer>

        {/* Interaction */}
        <CameraRig />
        
        {/* Soft Studio Reflections */}
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
