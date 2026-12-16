"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useRef, useState, useEffect } from "react";
import * as THREE from "three";

function acosCalc(i: number, total: number) {
  const ak = (i / (total - 1)) * 2 - 1;
  return Math.acos(Math.max(-1, Math.min(1, ak)));
}

function KineticSculpture() {
  const groupRef = useRef<THREE.Group>(null!);
  const innerGroupRef = useRef<THREE.Group>(null!);
  const { pointer } = useThree();
  const targetRotation = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    if (groupRef.current && innerGroupRef.current) {
      const time = state.clock.getElapsedTime();

      // Smooth mouse parallax
      targetRotation.current.x = THREE.MathUtils.lerp(
        targetRotation.current.x,
        pointer.y * 0.4,
        delta * 3
      );
      targetRotation.current.y = THREE.MathUtils.lerp(
        targetRotation.current.y,
        pointer.x * 0.5,
        delta * 3
      );

      groupRef.current.rotation.x = targetRotation.current.x + Math.sin(time * 0.2) * 0.05;
      groupRef.current.rotation.y = targetRotation.current.y + time * 0.15;

      innerGroupRef.current.rotation.z = Math.cos(time * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef} scale={1.5}>
      {/* Central structured core */}
      <mesh>
        <icosahedronGeometry args={[0.7, 0]} />
        <meshStandardMaterial
          color="#1c1c1c"
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[1.0, 0]} />
        <meshStandardMaterial
          color="#68b587"
          roughness={0.3}
          metalness={0.5}
          wireframe={true}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Inner kinetic rings & nodes */}
      <group ref={innerGroupRef}>
        {[1.2, 1.7, 2.2].map((radius, i) => (
          <mesh key={i} rotation={[i * 0.7, i * 0.5, 0]}>
            <torusGeometry args={[radius, 0.02, 16, 64]} />
            <meshStandardMaterial
              color={i === 1 ? "#68b587" : "#1c1c1c"}
              roughness={0.4}
              metalness={0.6}
              transparent
              opacity={i === 1 ? 0.8 : 0.35}
            />
          </mesh>
        ))}

        {/* Floating data nodes */}
        {Array.from({ length: 16 }).map((_, i) => {
          const phi = acosCalc(i, 16);
          const theta = i * 2.1;
          const r = 1.4 + (i % 3) * 0.35;
          const x = r * Math.sin(phi) * Math.cos(theta);
          const y = r * Math.sin(phi) * Math.sin(theta);
          const z = r * Math.cos(phi);

          return (
            <group key={i}>
              <mesh position={[x, y, z]}>
                <sphereGeometry args={[0.08, 16, 16]} />
                <meshStandardMaterial
                  color={i % 3 === 0 ? "#68b587" : "#1c1c1c"}
                  emissive={i % 3 === 0 ? "#68b587" : "#000000"}
                  emissiveIntensity={i % 3 === 0 ? 0.7 : 0.12}
                  roughness={0.2}
                  metalness={0.8}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function HeroSculptureMobile() {
  const ref = useRef<THREE.Group>(null!);
  const { pointer } = useThree();

  useFrame((state, delta) => {
    if (ref.current) {
      const time = state.clock.getElapsedTime();

      const targetX = pointer.y * 0.3;
      const targetY = pointer.x * 0.35;

      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetX, delta * 2);
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetY, delta * 2);

      ref.current.rotation.y += time * 0.1;
    }
  });

  return (
    <group ref={ref} scale={1.3}>
      <mesh>
        <icosahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#1c1c1c"
          roughness={0.25}
          metalness={0.7}
        />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[0.85, 0]} />
        <meshStandardMaterial
          color="#68b587"
          roughness={0.35}
          metalness={0.45}
          wireframe={true}
          transparent
          opacity={0.55}
        />
      </mesh>
      <group>
        {[1.1, 1.5, 1.9].map((radius, i) => (
          <mesh key={i} rotation={[i * 0.7, i * 0.5, 0]}>
            <torusGeometry args={[radius, 0.015, 14, 56]} />
            <meshStandardMaterial
              color={i === 1 ? "#68b587" : "#1c1c1c"}
              roughness={0.45}
              metalness={0.55}
              transparent
              opacity={i === 1 ? 0.75 : 0.3}
            />
          </mesh>
        ))}
        {Array.from({ length: 12 }).map((_, i) => {
          const phi = acosCalc(i, 12);
          const theta = i * 2.2;
          const r = 1.25 + (i % 3) * 0.3;
          const x = r * Math.sin(phi) * Math.cos(theta);
          const y = r * Math.sin(phi) * Math.sin(theta);
          const z = r * Math.cos(phi);

          return (
            <group key={i}>
              <mesh position={[x, y, z]}>
                <sphereGeometry args={[0.07, 14, 14]} />
                <meshStandardMaterial
                  color={i % 3 === 0 ? "#68b587" : "#1c1c1c"}
                  emissive={i % 3 === 0 ? "#68b587" : "#000000"}
                  emissiveIntensity={i % 3 === 0 ? 0.6 : 0.1}
                  roughness={0.25}
                  metalness={0.75}
                />
              </mesh>
            </group>
          );
        })}
      </group>
    </group>
  );
}

function FallbackVisual() {
  return (
    <div className="w-full h-full flex items-center justify-center bg-portfolio-ivory" role="img" aria-label="Abstract kinetic data sculpture sculpture visualization">
      <svg viewBox="0 0 200 200" className="w-48 h-48" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="100" cy="100" r="75" stroke="#1c1c1c" strokeOpacity="0.15" fill="none" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="50" stroke="#68b587" strokeOpacity="0.3" fill="none" />
        <polygon points="100,30 160,130 40,130" stroke="#1c1c1c" strokeOpacity="0.4" fill="none" />
        <polygon points="100,170 40,70 160,70" stroke="#68b587" strokeOpacity="0.5" fill="none" />
        <circle cx="100" cy="100" r="8" fill="#68b587" />
      </svg>
    </div>
  );
}

export function HeroSignatureVisual() {
  const [prefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isVisible, setIsVisible] = useState(false);
  const [webglSupported] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return !!(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
    } catch {
      return false;
    }
  });
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mounted = true;
    const checkMobile = () => { if (mounted) setIsMobile(window.innerWidth < 768); };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => { mounted = false; window.removeEventListener("resize", checkMobile); };
  }, []);

  useEffect(() => {
    let mounted = true;

    const observer = new IntersectionObserver(
      ([entry]) => { if (mounted) setIsVisible(entry.isIntersecting); },
      { threshold: 0.1, rootMargin: "100px" }
    );
    if (containerRef.current) observer.observe(containerRef.current);

    return () => {
      mounted = false;
      observer.disconnect();
    };
  }, []);

  if (!webglSupported) {
    return (
      <div ref={containerRef} className="w-full h-full" aria-hidden="true">
        <FallbackVisual />
      </div>
    );
  }

  const dpr = typeof window !== "undefined" ? Math.min(window.devicePixelRatio, 1.5) : 1.5;

  return (
    <div ref={containerRef} className="relative w-full h-full cursor-grab active:cursor-grabbing" aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      <Canvas
        camera={{ position: [0, 0, isMobile ? 2.5 : 2.8], fov: isMobile ? 50 : 45 }}
        dpr={isMobile ? Math.min(window.devicePixelRatio, 1.25) : dpr}
        frameloop={prefersReducedMotion || !isVisible ? "never" : "always"}
        style={{ width: "100%", height: "100%", display: "block" }}
        onCreated={({ gl }) => {
          const canvas = gl.domElement;
          const resize = () => {
            const parent = canvas.parentElement;
            if (parent) {
              const rect = parent.getBoundingClientRect();
              if (rect.width > 0 && rect.height > 0) {
                gl.setSize(rect.width, rect.height, false);
                console.log("Canvas resized to:", rect.width, rect.height);
              }
            }
          };
          resize();
          setTimeout(resize, 100);
          window.addEventListener("resize", resize);
          window.addEventListener("orientationchange", resize);
          return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("orientationchange", resize);
          };
        }}
      >
        <color attach="background" args={["transparent"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 3]} intensity={1.2} />
        <pointLight position={[-3, -3, -3]} intensity={0.4} color="#68b587" />

        {isMobile ? <HeroSculptureMobile /> : <KineticSculpture />}
      </Canvas>
    </div>
  );
}