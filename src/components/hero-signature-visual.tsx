"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

type MotionProfile = {
  desktopMotion: boolean;
  reducedMotion: boolean;
};

function useMotionProfile(): MotionProfile {
  const [desktopMotion, setDesktopMotion] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // R3F's size.width is the canvas width, not the browser viewport.
    // Use media queries so a 500px-wide desktop hero still gets desktop motion.
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setDesktopMotion(desktopQuery.matches);
      setReducedMotion(reducedQuery.matches);
    };

    update();
    desktopQuery.addEventListener("change", update);
    reducedQuery.addEventListener("change", update);
    return () => {
      desktopQuery.removeEventListener("change", update);
      reducedQuery.removeEventListener("change", update);
    };
  }, []);

  return { desktopMotion, reducedMotion };
}

function Sculpture({ desktopMotion, reducedMotion }: MotionProfile) {
  const assembly = useRef<THREE.Group>(null!);
  const pointer = useRef(new THREE.Vector2());
  const smoothPointer = useRef(new THREE.Vector2());
  const debugSample = useRef(-1);
  const { scene } = useGLTF("/models/signature-sculpture.glb");
  const model = useMemo(() => scene.clone(true), [scene]);

  useFrame((state, delta) => {
    if (!assembly.current) return;
    pointer.current.set(state.pointer.x, state.pointer.y);
    smoothPointer.current.lerp(pointer.current, 1 - Math.exp(-delta * 4.2));
    const t = state.clock.elapsedTime;

    // Reduced-motion softens movement instead of switching R3F to a demand
    // loop that freezes useFrame unless invalidate() is called.
    const turnSpeed = reducedMotion ? 0.42 : desktopMotion ? 1.72 : 0.96;
    const tiltX = reducedMotion ? 0.16 : desktopMotion ? 0.56 : 0.27;
    const tiltZ = reducedMotion ? 0.07 : desktopMotion ? 0.3 : 0.16;
    const pointerTilt = reducedMotion ? 0.1 : desktopMotion ? 0.36 : 0.2;

    assembly.current.rotation.y =
      t * turnSpeed + smoothPointer.current.x * (reducedMotion ? 0.16 : desktopMotion ? 0.58 : 0.34);
    assembly.current.rotation.x =
      Math.sin(t * (desktopMotion ? 0.68 : 0.52)) * tiltX - smoothPointer.current.y * pointerTilt;
    assembly.current.rotation.z = Math.sin(t * 0.48) * tiltZ + smoothPointer.current.x * 0.06;
    assembly.current.position.y = Math.sin(t * 0.82) * (reducedMotion ? 0.04 : 0.11);
    assembly.current.position.x = Math.sin(t * 0.29) * 0.035;
    const breath = 1 + Math.sin(t * 0.66) * (reducedMotion ? 0.01 : 0.022);
    assembly.current.scale.setScalar(breath);

    // Low-frequency dev-only telemetry lets Playwright verify real idle rotation
    // without relying on flaky WebGL screenshot capture.
    if (process.env.NODE_ENV !== "production") {
      const sample = Math.floor(t * 4);
      if (sample !== debugSample.current) {
        state.gl.domElement.dataset.motionSample = String(sample);
        state.gl.domElement.dataset.rotationY = assembly.current.rotation.y.toFixed(3);
        debugSample.current = sample;
      }
    }
  });

  return (
    <group ref={assembly}>
      <primitive object={model} />
    </group>
  );
}

function Scene(profile: MotionProfile) {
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
        <Sculpture {...profile} />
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
  const profile = useMotionProfile();

  if (!supported) return <FallbackVisual />;

  return (
    <div
      className="hero-canvas-shell"
      aria-label="Interactive 3D signature sculpture"
      data-motion-profile={profile.desktopMotion ? "desktop" : "mobile"}
      data-reduced-motion={profile.reducedMotion ? "true" : "false"}
    >
      <Canvas
        className="hero-canvas"
        camera={{ position: [0, 0, 5.35], fov: 38 }}
        dpr={[1, 1.35]}
        frameloop="always"
        gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      >
        <Scene {...profile} />
      </Canvas>
    </div>
  );
}
