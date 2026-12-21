"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useMemo, useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

function Sculpture() {
  const assembly = useRef<THREE.Group>(null!);
  const pointer = useRef(new THREE.Vector2());
  const smoothPointer = useRef(new THREE.Vector2());
  const { scene } = useGLTF("/models/signature-sculpture.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const viewportWidth = useThree((state) => state.size.width);
  const desktopMotion = viewportWidth >= 768;

  useFrame((state, delta) => {
    if (!assembly.current) return;
    pointer.current.set(state.pointer.x, state.pointer.y);
    smoothPointer.current.lerp(pointer.current, 1 - Math.exp(-delta * 2.4));
    const t = state.clock.elapsedTime;
    // A clearly visible, continuous kinetic turn; pointer input adds a second axis.
    assembly.current.rotation.y = t * (desktopMotion ? 1.42 : 0.96) + smoothPointer.current.x * (desktopMotion ? 0.48 : 0.34);
    assembly.current.rotation.x = Math.sin(t * 0.52) * (desktopMotion ? 0.38 : 0.27) - smoothPointer.current.y * (desktopMotion ? 0.28 : 0.2);
    assembly.current.rotation.z = Math.sin(t * 0.38) * (desktopMotion ? 0.22 : 0.16) + smoothPointer.current.x * 0.06;
    assembly.current.position.y = Math.sin(t * 0.82) * 0.09;
    assembly.current.position.x = Math.sin(t * 0.29) * 0.035;
    const breath = 1 + Math.sin(t * 0.66) * 0.022;
    assembly.current.scale.setScalar(breath);
  });

  return (
    <group ref={assembly}>
      <primitive object={model} />
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={["#20251f"]} />
      <fog attach="fog" args={["#20251f", 6.5, 11]} />
      <ambientLight intensity={0.72} />
      <hemisphereLight args={["#f5f0e6", "#59654d", 0.8]} />
      <directionalLight position={[3, 4, 5]} intensity={2.8} color="#fff1dc" />
      <directionalLight position={[-4, 1, -3]} intensity={2.2} color="#c6f36b" />
      <pointLight position={[0, -2, 3]} intensity={1.2} color="#d9e9b8" />
      <pointLight position={[2, 3, -2]} intensity={1.5} color="#d9e3ed" />
      <Suspense fallback={null}>
        <Sculpture />
      </Suspense>
    </>
  );
}

function FallbackVisual() {
  return (
    <div className="hero-3d-fallback" role="img" aria-label="Abstract folded kinetic ribbon sculpture">
      <svg viewBox="0 0 420 420" fill="none" aria-hidden="true">
        <path d="M73 216C101 85 298 77 339 191C383 311 201 372 109 274C35 196 151 80 251 123C340 161 316 282 220 298C143 311 88 252 113 191" stroke="#e8e3d8" strokeWidth="23" strokeLinecap="round"/>
        <path d="M73 216C101 85 298 77 339 191C383 311 201 372 109 274C35 196 151 80 251 123C340 161 316 282 220 298C143 311 88 252 113 191" stroke="#c6f36b" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </div>
  );
}

export function HeroSignatureVisual() {
  const [supported] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
    } catch { return false; }
  });
  const [reducedMotion] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (!supported) return <FallbackVisual />;

  return (
    <div className="hero-canvas-shell" aria-label="Interactive 3D signature sculpture">
      <Canvas
        className="hero-canvas"
        camera={{ position: [0, 0, 5.35], fov: 38 }}
        dpr={[1, 1.35]}
        frameloop={reducedMotion ? "demand" : "always"}
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
