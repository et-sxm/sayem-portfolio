"use client";

import { useState, useRef, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { QuadtreePortrait } from "@/components/quadtree-portrait";
import { ArrowLeft, ArrowRight, BrainCircuit, Code2, Layers3, Workflow, Sparkles } from "lucide-react";

const projects = [
  {
    number: "01",
    eyebrow: "SYSTEMS / AI",
    title: "AI Cloud Infrastructure",
    description: "A hands-on experiment in low-cost model serving: local inference, API workflows and the practical limits of available compute.",
    tags: ["Qwen3-4B", "Model serving", "API"],
    status: "Research in progress",
    art: "infra",
    visualLabel: "LOCAL INFERENCE / 01",
  },
  {
    number: "02",
    eyebrow: "SOFTWARE / BROWSER",
    title: "Browser Extension",
    description: "A browser software project exploring extension architecture and focused productivity workflows.",
    tags: ["JavaScript", "Browser APIs", "UX"],
    status: "In development",
    art: "extension",
    visualLabel: "BROWSER TOOL / 02",
  },
  {
    number: "03",
    eyebrow: "CREATIVE TECHNOLOGY",
    title: "AI Video Studio",
    description: "An early exploration of generative tools and the creative workflows around AI-assisted video.",
    tags: ["Generative AI", "Video", "Creative tools"],
    status: "Early exploration",
    art: "studio",
    visualLabel: "MOTION STUDY / 03",
  },
];

export function ProjectShowcase() {
  const [active, setActive] = useState(0);
  const pointerStart = useRef<number | null>(null);
  const move = (direction: number) => setActive((current) => (current + direction + projects.length) % projects.length);
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (pointerStart.current === null) return;
    const distance = event.clientX - pointerStart.current;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
    pointerStart.current = null;
  };

  return (
    <div className="showcase-wrap">
      <header className="showcase-heading">
        <div>
          <span className="section-kicker">SELECTED WORK / 01—03</span>
          <h2>Selected Work</h2>
          <p>Experiments, systems and things taking shape.</p>
        </div>
        <span className="showcase-side-note">A WORK IN PROGRESS, BY DESIGN</span>
      </header>
      <div
        className="capsule-stage"
        role="region"
        aria-label="Project showcase carousel"
        aria-roledescription="carousel"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={(event) => { pointerStart.current = event.clientX; }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { pointerStart.current = null; }}
      >
        {projects.map((project, index) => {
          const offset = ((index - active + projects.length + 1) % projects.length) - 1;
          const isActive = offset === 0;
          return (
            <article
              key={project.number}
              data-cursor="EXPLORE"
              className={`capsule-slide ${isActive ? "is-active" : "is-side"}`}
              style={{
                transform: `translate3d(calc(-50% + ${offset * 77}%), 0, 0) scale(${isActive ? 1 : 0.82}) rotateY(${offset * -9}deg)`,
                opacity: isActive ? 1 : 0.48,
                zIndex: isActive ? 3 : 1,
              }}
              aria-label={`${project.title}, slide ${index + 1} of ${projects.length}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => { if (!isActive) setActive(index); }}
            >
              <div className={`capsule-visual capsule-visual--${project.art}`} aria-hidden="true">
                <span className="capsule-visual-label">{project.visualLabel}</span>
                <div className="capsule-artwork">
                  {project.art === "infra" && <><div className="infra-orbit infra-orbit--one" /><div className="infra-orbit infra-orbit--two" /><div className="infra-core" /><div className="infra-readout">MODEL<br />READY</div></>}
                  {project.art === "extension" && <><div className="extension-window"><i /><i /><i /><b /><span>FOCUS / 02</span></div><div className="extension-tile extension-tile--one" /><div className="extension-tile extension-tile--two" /></>}
                  {project.art === "studio" && <><div className="studio-disc" /><div className="studio-wave">{Array.from({ length: 13 }, (_, i) => <i key={i} />)}</div><span className="studio-index">FRAME / 003</span></>}
                </div>
                <span className="capsule-visual-index">{project.number}</span>
              </div>
              <div className="capsule-copy">
                <div className="capsule-copy-top">
                  <span className="capsule-eyebrow">{project.eyebrow}</span>
                  <span className="capsule-status"><i />{project.status}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="capsule-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="showcase-controls">
        <div className="showcase-counter"><strong>0{active + 1}</strong><span>/ 0{projects.length}</span><div className="showcase-progress"><i style={{ width: `${((active + 1) / projects.length) * 100}%` }} /></div></div>
        <div className="showcase-arrows">
          <button type="button" aria-label="Previous project" onClick={() => move(-1)}><ArrowLeft size={18} /></button>
          <button type="button" aria-label="Next project" onClick={() => move(1)}><ArrowRight size={18} /></button>
        </div>
        <span className="showcase-hint">DRAG · SCROLL WITH ARROWS · EXPLORE</span>
      </div>
    </div>
  );
}

const capabilities = [
  { title: "AI & Data", note: "Learning models, exploring datasets and turning analysis into useful insight.", icon: BrainCircuit, index: "01" },
  { title: "Software", note: "Building practical tools with modern languages, APIs and thoughtful architecture.", icon: Code2, index: "02" },
  { title: "Web Experiences", note: "Developing responsive interfaces with motion, interaction and performance in mind.", icon: Layers3, index: "03" },
  { title: "Creative Tech", note: "Experimenting with 3D, generative workflows and the visual side of technology.", icon: Workflow, index: "04" },
];

export function CapabilityDock() {
  const [active, setActive] = useState(0);
  const current = capabilities[active];
  return (
    <div className="capability-wrap">
      <header className="capability-heading">
        <span className="section-kicker">WHAT I WORK WITH</span>
        <h2>Capabilities</h2>
        <p>Areas I’m building depth in, one project at a time.</p>
      </header>
      <div className="capability-dock" role="group" aria-label="Explore capabilities">
        {capabilities.map((item, index) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              type="button"
              className={`dock-item ${active === index ? "is-active" : ""}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onClick={() => setActive(index)}
              aria-pressed={active === index}
            >
              <span className="dock-item-index">{item.index}</span>
              <Icon className="dock-icon" strokeWidth={1.5} />
              <span className="dock-item-title">{item.title}</span>
            </button>
          );
        })}
      </div>
      <div className="dock-detail" aria-live="polite">
        <span className="dock-detail-mark"><Sparkles size={15} /> CURRENT FOCUS / {current.index}</span>
        <h3>{current.title}</h3>
        <p>{current.note}</p>
      </div>
      <p className="capability-footnote">A snapshot of active learning—not a claim of mastery.</p>
    </div>
  );
}

const traits = [
  "Interdisciplinary",
  "Independent thinker",
  "Creative discernment",
  "Persistent",
  "Reflective",
  "Emotionally attentive",
  "Self-directed",
];

const philosophy = [
  ["Ambition", "Self-overcoming"],
  ["Emotions", "Composure"],
  ["Identity", "Chosen, not assigned"],
  ["Desire", "Less attachment"],
  ["Meaning", "Create your own"],
];

export function PersonalityGallery() {
  return (
    <div className="personality-wrap">
      <header className="personality-heading">
        <span className="section-kicker">A LITTLE BEYOND THE WORK</span>
        <h2>The Person Behind the Projects</h2>
        <p>How I think, what I value, and what shapes the way I build.</p>
      </header>
      <div className="personality-gallery">
        <div className="portrait-frame" data-portrait-reveal>
          <Image src="/images/sayem-portrait-upscaled.webp" alt="Portrait of Sayem Ansari" fill priority={false} sizes="(max-width: 768px) 90vw, 420px" className="portrait-photo" draggable={false} />
          <QuadtreePortrait />
          <div className="portrait-caption">
            <span>THE HUMAN SIDE</span>
            <strong>Sayem Ansari</strong>
            <small>AI · DATA · SOFTWARE</small>
          </div>
          <span className="portrait-index">FIG. 01</span>
        </div>
        <div className="personality-content">
          <div className="trait-heading"><span className="section-kicker">PERSONALITY / 07 NOTES</span><h3>Curious by nature.<br />Intentional by choice.</h3></div>
          <div className="trait-cloud" aria-label="Personal traits">
            {traits.map((trait, index) => <span key={trait}><i>0{index + 1}</i>{trait}</span>)}
          </div>
          <div className="philosophy-panel">
            <span className="section-kicker">PERSONAL PHILOSOPHY</span>
            <div className="philosophy-grid">
              {philosophy.map(([title, note]) => <div key={title}><strong>{title}</strong><span>{note}</span></div>)}
            </div>
            <p>Nietzsche · Stoicism · Existentialism · Buddhism · Absurdism</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExploringGlowPanel() {
  const updateSpotlight = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    event.currentTarget.style.setProperty("--spot-x", `${x}%`);
    event.currentTarget.style.setProperty("--spot-y", `${y}%`);
    event.currentTarget.dataset.spotActive = "true";
  };

  return (
    <div
      className="about-glow-panel"
      data-spotlight
      onPointerMove={updateSpotlight}
      onPointerDown={updateSpotlight}
      onPointerLeave={(event) => { event.currentTarget.dataset.spotActive = "false"; }}
    >
      <span className="section-kicker">CURRENTLY EXPLORING</span>
      <h3>Questions worth<br />following.</h3>
      <ul>
        <li><i /> Model serving architectures</li>
        <li><i /> Interactive 3D & data visualisation</li>
        <li><i /> AI-assisted creative workflows</li>
        <li><i /> Edge inference and efficient systems</li>
      </ul>
      <a href="https://github.com/et-sxm" target="_blank" rel="noopener noreferrer">Notes & experiments on GitHub ↗</a>
      <span className="about-panel-coordinate">FIELD NOTES / 2026</span>
    </div>
  );
}
