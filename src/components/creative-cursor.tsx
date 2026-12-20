"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const INTERACTIVE = "a, button, [data-cursor], article, .project-art, [role='button']";

export function CreativeCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    const trail = trailRef.current;
    if (!ring || !dot || !trail || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    gsap.set([ring, dot, trail], { xPercent: -50, yPercent: -50 });
    const rx = gsap.quickTo(ring, "x", { duration: 0.42, ease: "power3.out" });
    const ry = gsap.quickTo(ring, "y", { duration: 0.42, ease: "power3.out" });
    const dx = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const dy = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });
    const tx = gsap.quickTo(trail, "x", { duration: 0.7, ease: "power3.out" });
    const ty = gsap.quickTo(trail, "y", { duration: 0.7, ease: "power3.out" });
    let active: HTMLElement | null = null;
    let visible = false;

    const resetMagnet = () => {
      if (active?.hasAttribute("data-magnetic")) {
        gsap.to(active, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)", overwrite: true });
      }
    };

    const onMove = (event: PointerEvent) => {
      if (!visible) {
        visible = true;
        ring.classList.add("is-visible");
        dot.classList.add("is-visible");
        trail.classList.add("is-visible");
      }
      rx(event.clientX); ry(event.clientY);
      dx(event.clientX); dy(event.clientY);
      tx(event.clientX); ty(event.clientY);

      const raw = event.target;
      const target = raw instanceof Element ? raw.closest<HTMLElement>(INTERACTIVE) : null;
      if (target !== active) {
        resetMagnet();
        active = target;
        ring.classList.toggle("is-hovering", Boolean(target));
        ring.dataset.label = target?.dataset.cursor || (target?.tagName === "ARTICLE" ? "EXPLORE" : target ? "OPEN" : "");
        document.documentElement.classList.toggle("cursor-over", Boolean(target));
      }

      if (target?.hasAttribute("data-magnetic")) {
        const rect = target.getBoundingClientRect();
        const dxMag = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dyMag = (event.clientY - (rect.top + rect.height / 2)) * 0.16;
        gsap.to(target, { x: dxMag, y: dyMag, duration: 0.35, ease: "power3.out", overwrite: true });
      }

      const portrait = raw instanceof Element ? raw.closest<HTMLElement>("[data-portrait-reveal]") : null;
      if (portrait) {
        const rect = portrait.getBoundingClientRect();
        portrait.style.setProperty("--portrait-x", String(event.clientX - rect.left) + "px");
        portrait.style.setProperty("--portrait-y", String(event.clientY - rect.top) + "px");
      }

      const surface = raw instanceof Element ? raw.closest<HTMLElement>("[data-spotlight]") : null;
      if (surface) {
        const rect = surface.getBoundingClientRect();
        surface.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
        surface.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
      }
    };

    const onLeave = () => {
      visible = false;
      ring.classList.remove("is-visible", "is-hovering");
      dot.classList.remove("is-visible");
      trail.classList.remove("is-visible");
      document.documentElement.classList.remove("cursor-over");
      resetMagnet();
      active = null;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      resetMagnet();
      gsap.killTweensOf([ring, dot, trail]);
    };
  }, []);

  return (
    <div className="creative-cursor" aria-hidden="true">
      <div ref={trailRef} className="creative-cursor__trail" />
      <div ref={ringRef} className="creative-cursor__ring" />
      <div ref={dotRef} className="creative-cursor__dot" />
    </div>
  );
}
