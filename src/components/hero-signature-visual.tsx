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

      // Smooth mouse parallax - more subtle
      targetRotation.current.x = THREE.MathUtils.lerp(
        targetRotation.current.x,
        pointer.y * 0.25,
        delta * 2
      );
      targetRotation.current.y = THREE.MathUtils.lerp(
        targetRotation.current.y,
        pointer.x * 0.3,
        delta * 2
      );

      groupRef.current.rotation.x = targetRotation.current.x + Math.sin(time * 0.15) * 0.03;
      groupRef.current.rotation.y = targetRotation.current.y + time * 0.1;

      innerGroupRef.current.rotation.z = Math.cos(time * 0.2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} scale={1.2}>
      {/* Central structured core */}
      <mesh>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#1c1c1c"
          roughness={0.15}
          metalness={0.85}
          wireframe={false}
        />
      </mesh>

      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[0.65, 0]} />
        <meshStandardMaterial
          color="#68b587"
          roughness={0.25}
          metalness={0.55}
          wireframe={true}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Inner kinetic rings & nodes */}
      <group ref={innerGroupRef}>
        {[0.9, 1.3, 1.7].map((radius, i) => (
          <mesh key={i} rotation={[i * 0.7, i * 0.5, 0]}>
            <torusGeometry args={[radius, 0.015, 16, 48]} />
            <meshStandardMaterial
              color={i === 1 ? "#68b587" : "#1c1c1c"}
              roughness={0.35}
              metalness={0.65}
              transparent
              opacity={i === 1 ? 0.65 : 0.25}
            />
          </mesh>
        ))}

        {/* Floating data nodes */}
        {Array.from({ length: 12 }).map((_, i) => {
          const phi = acosCalc(i, 12);
          const theta = i * 2.6;
          const r = 1.1 + (i % 3) * 0.25;
          const x = r * Math.sin(phi) * Math.cos(theta);
          const y = r * Math.sin(phi) * Math.sin(theta);
          const z = r * Math.cos(phi);

          return (
            <group key={i}>
              <mesh position={[x, y, z]}>
                <sphereGeometry args={[0.055, 14, 14]} />
                <meshStandardMaterial
                  color={i % 3 === 0 ? "#68b587" : "#1c1c1c"}
                  emissive={i % 3 === 0 ? "#68b587" : "#000000"}
                  emissiveIntensity={i % 3 === 0 ? 0.5 : 0.08}
                  roughness={0.18}
                  metalness={0.85}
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

      const targetX = pointer.y * 0.2;
      const targetY = pointer.x * 0.25;

      ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, targetX, delta * 1.5);
      ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, targetY, delta * 1.5);

      ref.current.rotation.y += time * 0.08;
    }
  });

  return (
    <group ref={ref} scale={1.1}>
      <mesh>
        <icosahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color="#1c1c1c"
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <octahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial
          color="#68b587"
          roughness={0.3}
          metalness={0.5}
          wireframe={true}
          transparent
          opacity={0.45}
        />
      </mesh>
      <group>
        {[0.85, 1.2, 1.55].map((radius, i) => (
          <mesh key={i} rotation={[i * 0.7, i * 0.5, 0]}>
            <torusGeometry args={[radius, 0.012, 12, 48]} />
            <meshStandardMaterial
              color={i === 1 ? "#68b587" : "#1c1c1c"}
              roughness={0.4}
              metalness={0.6}
              transparent
              opacity={i === 1 ? 0.6 : 0.25}
            />
          </mesh>
        ))}
        {Array.from({ length: 10 }).map((_, i) => {
          const phi = acosCalc(i, 10);
          const theta = i * 2.5;
          const r = 1.0 + (i % 3) * 0.25;
          const x = r * Math.sin(phi) * Math.cos(theta);
          const y = r * Math.sin(phi) * Math.sin(theta);
          const z = r * Math.cos(phi);

          return (
            <group key={i}>
              <mesh position={[x, y, z]}>
                <sphereGeometry args={[0.05, 12, 12]} />
                <meshStandardMaterial
                  color={i % 3 === 0 ? "#68b587" : "#1c1c1c"}
                  emissive={i % 3 === 0 ? "#68b587" : "#000000"}
                  emissiveIntensity={i % 3 === 0 ? 0.5 : 0.08}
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
        className="hero-canvas"
        camera={{ position: [0, 0, isMobile ? 2.5 : 2.8], fov: isMobile ? 50 : 45 }}
        dpr={isMobile ? Math.min(window.devicePixelRatio, 1.25) : dpr}
        frameloop={prefersReducedMotion || !isVisible ? "never" : "always"}
        style={{ width: "100%", height: "100%", display: "block" }}
        onCreated={({ gl, size }) => {
          const canvas = gl.domElement;
          // Force canvas to fill container immediately with high specificity
          canvas.style.setProperty("width", "100%", "important");
          canvas.style.setProperty("height", "100%", "important");
          canvas.style.setProperty("display", "block", "important");
          // Set initial canvas size from R3F's size parameter (CSS pixels * DPR)
          canvas.width = size.width;
          canvas.height = size.height;

          const resize = () => {
            // Observe the containerRef which is the hero-canvas wrapper div
            const parent = containerRef.current;
            if (parent) {
              const rect = parent.getBoundingClientRect();
              if (rect.width > 0 && rect.height > 0) {
                gl.setSize(rect.width, rect.height, false);
                canvas.width = rect.width;
                canvas.height = rect.height;
                // Also set canvas CSS size to match drawing buffer
                canvas.style.width = `${rect.width}px`;
                canvas.style.height = `${rect.height}px`;
              }
            }
          };
          resize();
          // Fallback resize after layout settles
          setTimeout(resize, 50);
          setTimeout(resize, 200);
          // Use ResizeObserver on the canvas's parent (R3F wrapper div)
          const observer = new ResizeObserver(resize);
          if (canvas.parentElement) observer.observe(canvas.parentElement);
          window.addEventListener("resize", resize);
          window.addEventListener("orientationchange", resize);

          // WebGL context loss/restoration handling
          const handleContextLost = (e: Event) => {
            e.preventDefault();
            console.warn("WebGL context lost");
          };
          const handleContextRestored = () => {
            console.log("WebGL context restored");
            resize();
          };
          canvas.addEventListener("webglcontextlost", handleContextLost);
          canvas.addEventListener("webglcontextrestored", handleContextRestored);

          return () => {
            observer.disconnect();
            window.removeEventListener("resize", resize);
            window.removeEventListener("orientationchange", resize);
            canvas.removeEventListener("webglcontextlost", handleContextLost);
            canvas.removeEventListener("webglcontextrestored", handleContextRestored);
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