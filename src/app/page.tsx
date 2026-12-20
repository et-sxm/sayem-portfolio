"use client";

import { Globe, Menu, X, ExternalLink, ArrowRight, Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Button } from "@/components/ui/button";
import { HeroSignatureVisual } from "@/components/hero-signature-visual";
import { CreativeCursor } from "@/components/creative-cursor";
import {
  ProjectShowcase,
  CapabilityDock,
  PersonalityGallery,
  ExploringGlowPanel,
} from "@/components/portfolio-interactions";

const THEME_KEY = "sayem-portfolio-theme";

function subscribeTheme(callback: () => void) {
  window.addEventListener("portfolio-theme-change", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme-change", callback);
    window.removeEventListener("storage", callback);
  };
}

function getThemeSnapshot(): "dark" | "light" {
  return window.localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): "dark" | "light" { return "dark"; }

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  // One animation clock drives Lenis and ScrollTrigger.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const lenis = new Lenis({
      duration: 1.12,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
      syncTouch: false,
      autoRaf: false,
    });
    const updateScroll = () => ScrollTrigger.update();
    const raf = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", updateScroll);
    gsap.ticker.add(raf);

    return () => {
      lenis.off("scroll", updateScroll);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("section[id]").forEach((section) => {
        const heading = section.querySelector<HTMLElement>("h2");
        if (!heading) return;
        gsap.from(heading, {
          y: 18,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%", once: true },
        });
      });

      gsap.fromTo(
        ".hero-art-panel",
        { yPercent: 0, rotate: 0, scale: 1 },
        {
          yPercent: 15,
          rotate: -3,
          scale: 0.94,
          ease: "none",
          scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1.3 },
        }
      );

      gsap.utils.toArray<HTMLElement>(
        ".showcase-heading, #capabilities .dock-item, #personality .trait-cloud > span, #about .about-glow-panel, #contact .contact-block"
      ).forEach((item, index) => {
        gsap.from(item, {
          y: 28,
          opacity: 0,
          duration: 0.8,
          delay: (index % 4) * 0.045,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 90%", once: true },
        });
      });

      gsap.to(".scroll-progress__bar", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
        },
      });
    });

    return () => context.revert();
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const toggleTheme = () => {
    window.localStorage.setItem(THEME_KEY, theme === "dark" ? "light" : "dark");
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  return (
    <div className="portfolio-root flex min-h-screen flex-col bg-portfolio-ivory text-portfolio-charcoal">
      <div className="scroll-progress" aria-hidden="true"><div className="scroll-progress__bar" /></div>
      <CreativeCursor />

      <nav className="portfolio-nav sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <a href="#top" className="portfolio-wordmark" aria-label="Sayem Ansari, back to top">
            <span className="wordmark-mark">S.</span>
            <span>Sayem Ansari</span>
          </a>

          <div className="hidden items-center gap-9 text-sm md:flex">
            <a data-magnetic data-cursor="JUMP" href="#work">Work</a>
            <a data-magnetic data-cursor="JUMP" href="#capabilities">Capabilities</a>
            <a data-magnetic data-cursor="JUMP" href="#personality">About me</a>
            <a data-magnetic data-cursor="SAY HELLO" href="#contact">Contact</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch entire site to light mode" : "Switch entire site to dark mode"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
              <span>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <div className="md:hidden">
              <Button
                ref={menuButtonRef}
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-menu"
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                className="mobile-menu-trigger"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
        </div>
        {mobileMenuOpen && (
          <div id="mobile-menu" className="mobile-menu-panel md:hidden">
            <nav className="flex flex-col gap-4 px-6 py-5">
              <a href="#work" onClick={closeMobileMenu}>Work</a>
              <a href="#capabilities" onClick={closeMobileMenu}>Capabilities</a>
              <a href="#personality" onClick={closeMobileMenu}>About me</a>
              <a href="#contact" onClick={closeMobileMenu}>Contact</a>
            </nav>
          </div>
        )}
      </nav>

      <main id="top">
        <section className="hero-section relative flex min-h-[88vh] items-center px-6 py-24 md:min-h-screen md:py-32">
          <div className="container mx-auto max-w-6xl">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div className="hero-copy space-y-8">
                <span className="section-kicker">AI · DATA · SOFTWARE · CREATIVE TECHNOLOGY</span>
                <motion.h1
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-5xl font-semibold leading-[1.02] tracking-[-0.055em] md:text-6xl lg:text-7xl"
                >
                  Ideas into{" "}<br /><span>working things.</span>
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.16 }}
                  className="max-w-md text-lg leading-relaxed"
                >
                  I build across AI, data and software — exploring ideas and turning them into useful digital experiences.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.28 }}
                  className="flex flex-wrap gap-3"
                >
                  <Link href="#work"><Button data-magnetic className="hero-primary-button">Explore my work <ArrowRight className="ml-2 h-4 w-4" /></Button></Link>
                  <Link href="#personality"><Button data-magnetic variant="outline" className="hero-secondary-button">A little about me</Button></Link>
                </motion.div>
                <div className="hero-footnote"><span className="hero-status-dot" /> OPEN TO LEARNING, BUILDING & COLLABORATING</div>
              </div>
              <div className="hero-art-panel relative aspect-square overflow-hidden rounded-[2rem] lg:aspect-[4/4.5]">
                <HeroSignatureVisual />
                <span className="hero-art-caption">FORM STUDY / 001</span>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="portfolio-section portfolio-work px-6 py-24 md:py-32">
          <div className="container mx-auto max-w-6xl"><ProjectShowcase /></div>
        </section>

        <section id="capabilities" className="portfolio-section portfolio-capabilities px-6 py-24 md:py-32">
          <div className="container mx-auto max-w-6xl"><CapabilityDock /></div>
        </section>

        <section id="about" className="portfolio-section portfolio-about px-6 py-24 md:py-32">
          <div className="container mx-auto max-w-6xl">
            <header className="section-heading">
              <span className="section-kicker">THE FOUNDATION</span>
              <h2>About</h2>
              <p>A little context behind the work and what I’m drawn to.</p>
            </header>
            <div className="about-layout">
              <div className="about-facts">
                <div className="about-fact">
                  <span className="section-kicker">01 / EDUCATION</span>
                  <h3>BCA — Data Science & AI</h3>
                  <p>ICFAI University Jharkhand<br />2024–2027</p>
                </div>
                <div className="about-fact">
                  <span className="section-kicker">02 / INTERESTS</span>
                  <h3>Where curiosity leads</h3>
                  <p>Applied AI, data visualisation, interactive web experiences, creative technology and philosophy.</p>
                </div>
                <div className="about-fact">
                  <span className="section-kicker">03 / CURRENT DIRECTION</span>
                  <h3>Learning by making</h3>
                  <p>Building practical software while exploring the intersection of intelligent systems and thoughtful digital experiences.</p>
                </div>
              </div>
              <ExploringGlowPanel />
            </div>
          </div>
        </section>

        <section id="personality" className="portfolio-section portfolio-personality px-6 py-24 md:py-32">
          <div className="container mx-auto max-w-6xl"><PersonalityGallery /></div>
        </section>

        <section id="contact" className="portfolio-section portfolio-contact px-6 py-24 md:py-32">
          <div className="container mx-auto max-w-6xl">
            <header className="section-heading">
              <span className="section-kicker">THE NEXT CONVERSATION</span>
              <h2>Beyond the build.</h2>
              <p>Good work gets better when ideas move between people.</p>
            </header>
            <div className="contact-layout">
              <div className="contact-block">
                <span className="section-kicker">CURRENTLY EXPLORING</span>
                <h3>Make something<br />worth using.</h3>
                <p>Model serving, creative AI workflows and expressive interfaces. I share experiments and learning milestones as they take shape.</p>
              </div>
              <div className="contact-block contact-links">
                <a href="https://github.com/et-sxm" target="_blank" rel="noopener noreferrer"><Globe size={18} /><span>GitHub</span><ExternalLink size={15} /></a>
                <a href="https://www.linkedin.com/in/sayem-ansari-9336093ab/" target="_blank" rel="noopener noreferrer"><Globe size={18} /><span>LinkedIn</span><ExternalLink size={15} /></a>
                <a href="https://www.youtube.com/@SayemAnsari-qq4uo" target="_blank" rel="noopener noreferrer"><Globe size={18} /><span>YouTube</span><ExternalLink size={15} /></a>
                <a href="https://www.instagram.com/youuu.meee._/" target="_blank" rel="noopener noreferrer"><Globe size={18} /><span>Instagram</span><ExternalLink size={15} /></a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer px-6 py-8">
        <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm sm:flex-row">
          <span>© 2026 Sayem Ansari</span>
          <span>Ideas, experiments & things made with intention.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </div>
  );
}
