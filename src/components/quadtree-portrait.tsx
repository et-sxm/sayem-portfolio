"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

export function QuadtreePortrait() {
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointer = useRef<Point | null>(null);
  const target = useRef<Point | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const photo = new window.Image();
    photo.src = "/images/sayem-portrait-upscaled.webp";
    let frame = 0;
    let width = 0;
    let height = 0;
    let pixels: ImageData | null = null;
    let photoBuffer: HTMLCanvasElement | null = null;
    let disposed = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (photo.complete && photo.naturalWidth) {
        const buffer = document.createElement("canvas");
        buffer.width = Math.ceil(width);
        buffer.height = Math.ceil(height);
        const bctx = buffer.getContext("2d", { willReadFrequently: true });
        if (!bctx) return;
        const scale = Math.max(width / photo.naturalWidth, height / photo.naturalHeight);
        const sw = width / scale;
        const sh = height / scale;
        const sx = (photo.naturalWidth - sw) * 0.5;
        const sy = (photo.naturalHeight - sh) * 0.42;
        bctx.drawImage(photo, sx, sy, sw, sh, 0, 0, width, height);
        photoBuffer = buffer;
        pixels = bctx.getImageData(0, 0, Math.ceil(width), Math.ceil(height));
      }
      draw();
    };

    const colorAt = (x: number, y: number) => {
      if (!pixels) return [25, 34, 25];
      const px = Math.max(0, Math.min(pixels.width - 1, Math.floor(x)));
      const py = Math.max(0, Math.min(pixels.height - 1, Math.floor(y)));
      const i = (py * pixels.width + px) * 4;
      return [pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]];
    };

    const drawTile = (x: number, y: number, size: number, focus: Point | null) => {
      const cx = x + size * 0.5;
      const cy = y + size * 0.5;
      const dist = focus ? Math.hypot(cx - focus.x, cy - focus.y) : Infinity;
      const shouldSplit = size > 9 && dist < 88 + size * 0.48;

      if (shouldSplit) {
        const half = size * 0.5;
        drawTile(x, y, half, focus);
        drawTile(x + half, y, half, focus);
        drawTile(x, y + half, half, focus);
        drawTile(x + half, y + half, half, focus);
        return;
      }

      const w = Math.min(size, width - x);
      const h = Math.min(size, height - y);
      if (w <= 0 || h <= 0) return;
      const [r, g, b] = colorAt(cx, cy);
      const alpha = size <= 12 ? 0.2 : size <= 24 ? 0.58 : 0.96;
      const gap = size <= 12 ? 0.65 : size <= 24 ? 1.35 : 2.1;
      const inset = gap * 0.5;
      const tw = Math.max(0, w - gap);
      const th = Math.max(0, h - gap);
      if (size <= 18 && photoBuffer) {
        // The finest quadtree leaves reveal actual pixels from the portrait.
        ctx.drawImage(photoBuffer, x, y, w, h, x + inset, y + inset, tw, th);
      } else {
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(x + inset, y + inset, tw, th, Math.min(7, size * 0.12));
        } else {
          ctx.rect(x + inset, y + inset, tw, th);
        }
        ctx.fill();
      }
      if (size > 24) {
        ctx.strokeStyle = "rgba(218,232,202,.11)";
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
    };

    const draw = () => {
      if (disposed || !ctx || !width || !height) return;
      const light = document.documentElement.dataset.theme === "light";
      ctx.fillStyle = light ? "#e9e8de" : "#0a0d0b";
      ctx.fillRect(0, 0, width, height);
      const focus = pointer.current;
      const base = 128;
      for (let y = 0; y < height; y += base) {
        for (let x = 0; x < width; x += base) drawTile(x, y, base, focus);
      }
    };

    const animate = () => {
      if (disposed) return;
      if (target.current) {
        if (!pointer.current) pointer.current = { ...target.current };
        else {
          pointer.current.x += (target.current.x - pointer.current.x) * 0.22;
          pointer.current.y += (target.current.y - pointer.current.y) * 0.22;
        }
      } else if (pointer.current) {
        pointer.current.x += (width * 0.5 - pointer.current.x) * 0.16;
        pointer.current.y += (height * 0.5 - pointer.current.y) * 0.16;
        if (Math.hypot(pointer.current.x - width * 0.5, pointer.current.y - height * 0.5) < 2) pointer.current = null;
      }
      draw();
      const settling = target.current
        ? Math.hypot((pointer.current?.x ?? 0) - target.current.x, (pointer.current?.y ?? 0) - target.current.y) > 0.35
        : pointer.current !== null;
      if (settling && !reduced) frame = requestAnimationFrame(animate);
    };

    const queueDraw = () => {
      if (frame) cancelAnimationFrame(frame);
      if (reduced) {
        pointer.current = target.current ? { ...target.current } : null;
        draw();
      } else frame = requestAnimationFrame(animate);
    };

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      target.current = { x: event.clientX - rect.left, y: event.clientY - rect.top };
      queueDraw();
    };
    const onLeave = () => { target.current = null; queueDraw(); };
    const onFocus = () => {
      target.current = { x: width * 0.5, y: height * 0.46 };
      queueDraw();
    };
    const onThemeChange = () => draw();

    photo.onload = resize;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("focus", onFocus);
    window.addEventListener("portfolio-theme-change", onThemeChange);
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    if (photo.complete && photo.naturalWidth) resize();

    return () => {
      disposed = true;
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("focus", onFocus);
      window.removeEventListener("portfolio-theme-change", onThemeChange);
      photo.onload = null;
    };
  }, []);

  return (
    <div ref={hostRef} className="portrait-quadtree-host" tabIndex={0} role="img" aria-label="Move the pointer or focus here to reveal the portrait through smaller colour tiles">
      <canvas ref={canvasRef} className="portrait-quadtree" />
    </div>
  );
}
