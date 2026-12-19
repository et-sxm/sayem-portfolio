"use client";

import { Globe, Menu, X, ExternalLink, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { HeroSignatureVisual } from "@/components/hero-signature-visual";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  // Register GSAP plugins
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
  }, []);
  // Preserve keyboard access to the mobile navigation.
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
  // Scroll-triggered reveals. Respect reduced motion and revert every GSAP
  // animation/ScrollTrigger on unmount (including React Strict Mode remounts).
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("section[id]").forEach((section) => {
        const heading = section.querySelector<HTMLElement>("h2");
        if (!heading) return;

        gsap.from(heading, {
          autoAlpha: 0,
          y: 28,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("#work article").forEach((card, index) => {
        gsap.from(card, {
          autoAlpha: 0,
          y: 32,
          duration: 0.7,
          delay: index * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
          },
        });
      });
    });

    return () => context.revert();
  }, []);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <div className="flex flex-col min-h-screen bg-portfolio-ivory text-portfolio-charcoal">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-portfolio-ivory/90 backdrop-blur supports-[backdrop-filter]:bg-portfolio-ivory/80 border-b border-portfolio-charcoal/10">
        <div className="container mx-auto flex items-center justify-between py-4 px-6">
          <div className="text-xl font-bold tracking-tight text-portfolio-charcoal">
            Sayem Ansari
          </div>
          <div className="hidden md:flex items-center space-x-10 text-sm">
            <a href="#work" className="text-portfolio-charcoal/70 hover:text-portfolio-accent transition-colors">Work</a>
            <a href="#about" className="text-portfolio-charcoal/70 hover:text-portfolio-accent transition-colors">About</a>
            <a href="#personality" className="text-portfolio-charcoal/70 hover:text-portfolio-accent transition-colors">Personality</a>
            <a href="#contact" className="text-portfolio-charcoal/70 hover:text-portfolio-accent transition-colors">Contact</a>
          </div>
          <div className="md:hidden flex items-center space-x-4">
            <Button
              ref={menuButtonRef}
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div id="mobile-menu" className="md:hidden py-4 px-6 border-t border-portfolio-charcoal/10">
            <nav className="flex flex-col space-y-3">
              <a href="#work" onClick={closeMobileMenu} className="text-portfolio-charcoal hover:text-portfolio-accent transition-colors">Work</a>
              <a href="#about" onClick={closeMobileMenu} className="text-portfolio-charcoal hover:text-portfolio-accent transition-colors">About</a>
              <a href="#personality" onClick={closeMobileMenu} className="text-portfolio-charcoal hover:text-portfolio-accent transition-colors">Personality</a>
              <a href="#contact" onClick={closeMobileMenu} className="text-portfolio-charcoal hover:text-portfolio-accent transition-colors">Contact</a>
            </nav>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center py-24 px-6 md:py-32">
        <div className="container mx-auto max-w-6xl h-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-stretch h-full">
            <div className="space-y-8">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-portfolio-charcoal leading-[1.05]"
              >
                Ideas into working things.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="text-lg md:text-xl text-portfolio-charcoal/60 max-w-md leading-relaxed"
              >
                I build across AI, data and software — exploring ideas and turning them into useful digital experiences.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link href="#work">
                  <Button className="bg-portfolio-accent text-portfolio-accent-foreground hover:opacity-90 px-6 py-3 text-sm">
                    See My Work
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
                <Link href="#about">
                  <Button variant="outline" className="border-portfolio-charcoal/20 hover:bg-portfolio-charcoal/5 px-6 py-3 text-sm">
                    About Me
                  </Button>
                </Link>
              </motion.div>
            </div>
            <div className="relative aspect-square lg:aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-portfolio-ivory to-portfolio-charcoal/5 dark:from-portfolio-charcoal dark:to-portfolio-ivory/5" style={{ width: "100%", height: "100%", minHeight: "400px" }}>
              <div style={{ width: "100%", height: "100%" }}>
                <HeroSignatureVisual />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" ref={(el) => { sectionRefs.current[0] = el; }} className="py-24 px-6 md:py-32">
        <div className="container mx-auto max-w-6xl">
          <motion.header
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-portfolio-charcoal">Selected Work</h2>
            <p className="mt-3 text-portfolio-charcoal/50">Ongoing experiments and learning projects</p>
          </motion.header>
          <div className="space-y-8 md:grid md:grid-cols-3 md:gap-8">
            {/* Project 1 */}
            <motion.article
              ref={(el: HTMLElement | null) => { sectionRefs.current[1] = el; }}
              className="group relative p-6 md:p-8 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl transition-all hover:border-portfolio-accent/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(104, 181, 135, 0.25)" }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <div className="absolute top-4 right-4 text-xs font-mono text-portfolio-charcoal/30">01</div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">AI Cloud Infrastructure</h3>
                <p className="text-sm text-portfolio-charcoal/60 mb-5 leading-relaxed">
                  Ongoing exploration of low-cost AI infrastructure, model serving and API integration. Currently experimenting with affordable compute options and API workflows.
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">AI</span>
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">Infrastructure</span>
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">API</span>
                </div>
                <span className="text-sm text-portfolio-charcoal/40">Code: coming soon</span>
              </motion.div>
            </motion.article>

            {/* Project 2 */}
            <motion.article
              ref={(el: HTMLElement | null) => { sectionRefs.current[2] = el; }}
              className="group relative p-6 md:p-8 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl transition-all hover:border-portfolio-accent/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(104, 181, 135, 0.25)" }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <div className="absolute top-4 right-4 text-xs font-mono text-portfolio-charcoal/30">02</div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Browser Extension</h3>
                <p className="text-sm text-portfolio-charcoal/60 mb-5 leading-relaxed">
                  A browser-based software project exploring extensions and productivity tools.
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">JavaScript</span>
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">Extension</span>
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">Browser</span>
                </div>
                <span className="text-sm text-portfolio-charcoal/40">Code: coming soon</span>
              </motion.div>
            </motion.article>

            {/* Project 3 */}
            <motion.article
              ref={(el: HTMLElement | null) => { sectionRefs.current[3] = el; }}
              className="group relative p-6 md:p-8 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl transition-all hover:border-portfolio-accent/30 hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
              whileHover={{ y: -8, boxShadow: "0 25px 50px -12px rgba(104, 181, 135, 0.25)" }}
              whileTap={{ scale: 0.98 }}
              layout
            >
              <div className="absolute top-4 right-4 text-xs font-mono text-portfolio-charcoal/30">03</div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">AI Video Studio</h3>
                <p className="text-sm text-portfolio-charcoal/60 mb-5 leading-relaxed">
                  AI-assisted creative technology project currently in early exploration. Investigating generative tools for video creation workflows.
                </p>
                <div className="flex flex-wrap gap-2 mb-5">
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">AI</span>
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">Video</span>
                  <span className="text-xs px-2 py-1 bg-portfolio-charcoal/5 rounded-full text-portfolio-charcoal/60">Creative</span>
                </div>
                <span className="text-sm text-portfolio-charcoal/40">Code: coming soon</span>
              </motion.div>
            </motion.article>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 px-6 md:py-32 bg-portfolio-charcoal/3">
        <div className="container mx-auto max-w-6xl">
          <header className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-portfolio-charcoal">Capabilities</h2>
            <p className="mt-3 text-portfolio-charcoal/50">Tools and areas of active learning</p>
          </header>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 text-center bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
              <h3 className="text-lg font-semibold mb-2 text-portfolio-charcoal">AI & Data</h3>
              <p className="text-sm text-portfolio-charcoal/60">Machine learning fundamentals, data analysis, model experimentation</p>
            </div>
            <div className="p-6 text-center bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
              <h3 className="text-lg font-semibold mb-2 text-portfolio-charcoal">Software Development</h3>
              <p className="text-sm text-portfolio-charcoal/60">TypeScript, React, Node.js, APIs — learning through building</p>
            </div>
            <div className="p-6 text-center bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
              <h3 className="text-lg font-semibold mb-2 text-portfolio-charcoal">Web Development</h3>
              <p className="text-sm text-portfolio-charcoal/60">Next.js, Tailwind, interactive experiences, performance</p>
            </div>
            <div className="p-6 text-center bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
              <h3 className="text-lg font-semibold mb-2 text-portfolio-charcoal">Tools & Workflow</h3>
              <p className="text-sm text-portfolio-charcoal/60">Git, VS Code, Three.js, GSAP, Motion — exploring the ecosystem</p>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-portfolio-charcoal/50">
            Currently a BCA student — these reflect coursework, self-directed projects, and ongoing exploration.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 px-6 md:py-32">
        <div className="container mx-auto max-w-6xl">
          <header className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-portfolio-charcoal">About</h2>
          </header>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-portfolio-charcoal">Education</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  BCA, Data Science & AI<br />
                  ICFAI University Jharkhand<br />
                  2024–2027
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-portfolio-charcoal">Interests</h3>
                <ul className="text-portfolio-charcoal/70 space-y-3 leading-relaxed">
                  <li>AI and machine learning applications</li>
                  <li>Data visualization and storytelling</li>
                  <li>Interactive web experiences</li>
                  <li>Creative technology and generative art</li>
                  <li>Philosophy and existential thought</li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-portfolio-charcoal">Current Focus</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  Building practical AI tools that explore the intersection of technology and creativity.
                  Currently learning and experimenting with model serving architectures.
                </p>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="aspect-square rounded-2xl bg-portfolio-ivory border border-portfolio-charcoal/10 flex items-center justify-center">
                <div className="p-8 max-w-sm">
                  <h3 className="text-xl font-semibold text-portfolio-charcoal mb-4">Currently Exploring</h3>
                  <ul className="space-y-3 text-portfolio-charcoal/70 text-sm leading-relaxed">
                    <li>• Model serving architectures</li>
                    <li>• Three.js interactive data visualization</li>
                    <li>• AI-assisted creative workflows</li>
                    <li>• Edge computing for ML inference</li>
                  </ul>
                  <p className="mt-6 text-xs text-portfolio-charcoal/50">
                    Technical notes and milestones on <a href="https://github.com/et-sxm" className="underline hover:text-portfolio-accent" target="_blank" rel="noopener noreferrer">GitHub</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personality - The Person Behind the Projects */}
      <section id="personality" className="py-24 px-6 md:py-32 bg-portfolio-charcoal/3">
        <div className="container mx-auto max-w-6xl">
          <header className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-portfolio-charcoal">The Person Behind the Projects</h2>
            <p className="mt-3 text-portfolio-charcoal/50 max-w-2xl mx-auto">
              Traits that shape how I approach problems, decisions and creative work
            </p>
          </header>

          <div className="space-y-10 lg:grid lg:grid-cols-2 lg:gap-8">
            <div className="space-y-6">
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Interdisciplinary Curiosity</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I&apos;m drawn to where technology, creativity, philosophy and entrepreneurship intersect. When exploring a new problem, I often look for connections across different fields rather than staying within familiar territory.
                </p>
              </div>
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Independent Thinking</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I tend to question assumptions and dig into how things work under the hood. This curiosity drives me to read documentation and source code, and to experiment with approaches that differ from the most obvious solutions.
                </p>
              </div>
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Creative Discernment</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I pay attention to what makes creative work feel meaningful versus generic. This sensitivity helps me evaluate which ideas are worth pursuing deeply, and which might benefit from a different approach.
                </p>
              </div>
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Persistence Through Complexity</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I&apos;m comfortable working through difficult problems iteratively. Rather than expecting immediate clarity, I map out where things break and rebuild understanding in smaller pieces.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Reflective Self-Awareness</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I take time to think about what I&apos;m building and why. This reflection helps me notice patterns in my work and adjust my approach when something isn&apos;t clicking — for me or for users.
                </p>
              </div>
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Emotional Attentiveness</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I care about how my work feels to use, not just whether it works. This means paying attention to edge cases, friction points, and whether I&apos;m communicating clearly with both users and collaborators.
                </p>
              </div>
              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-3 text-portfolio-charcoal">Self-Directed Ambition</h3>
                <p className="text-portfolio-charcoal/70 leading-relaxed">
                  I&apos;m interested in building work that matters to me and creates real value. This means choosing projects carefully, learning continuously, and taking ownership of both the technical and experiential aspects.
                </p>
              </div>

              <div className="p-6 bg-portfolio-ivory border border-portfolio-charcoal/10 rounded-xl">
                <h3 className="text-xl font-semibold mb-5 text-portfolio-charcoal">Personal Philosophy</h3>
                <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 text-center">
                  <div>
                    <h4 className="text-portfolio-accent font-bold mb-1">Ambition</h4>
                    <p className="text-xs text-portfolio-charcoal/60">Continuous self-overcoming</p>
                  </div>
                  <div>
                    <h4 className="text-portfolio-accent font-bold mb-1">Emotions</h4>
                    <p className="text-xs text-portfolio-charcoal/60">Composure over reaction</p>
                  </div>
                  <div>
                    <h4 className="text-portfolio-accent font-bold mb-1">Identity</h4>
                    <p className="text-xs text-portfolio-charcoal/60">Defined by choices</p>
                  </div>
                  <div>
                    <h4 className="text-portfolio-accent font-bold mb-1">Desire</h4>
                    <p className="text-xs text-portfolio-charcoal/60">Pursuit without attachment</p>
                  </div>
                  <div>
                    <h4 className="text-portfolio-accent font-bold mb-1">Meaning</h4>
                    <p className="text-xs text-portfolio-charcoal/60">Value in the present</p>
                  </div>
                </div>
                <p className="text-xs text-portfolio-charcoal/50 mt-4 text-center">
                  Influences: Nietzsche, Stoicism, Existentialism, Buddhism, Absurdism
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beyond the Build & Contact */}
      <section id="contact" className="py-24 px-6 md:py-32">
        <div className="container mx-auto max-w-6xl">
          <header className="mb-16 text-center">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-portfolio-charcoal">Beyond the Build</h2>
          </header>

          <div className="space-y-12 lg:grid lg:grid-cols-2 lg:gap-12">
            <div>
              <h3 className="text-xl font-semibold mb-4 text-portfolio-charcoal">Experiments &amp; Learning</h3>
              <p className="text-portfolio-charcoal/70 leading-relaxed">
                Currently exploring: Model serving architectures, Three.js for interactive data visualization,
                and AI-assisted creative workflows. Check my GitHub for technical notes and learning milestones.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold mb-4 text-portfolio-charcoal">Contact</h3>
              <div className="space-y-4">
                <a
                  href="https://github.com/et-sxm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-portfolio-charcoal/70 hover:text-portfolio-accent transition-colors group"
                >
                  <Globe className="h-5 w-5 group-hover:text-portfolio-accent transition-colors" />
                  <span>GitHub</span>
                  <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
                <a
                  href="https://www.linkedin.com/in/sayem-ansari-9336093ab/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-portfolio-charcoal/70 hover:text-portfolio-accent transition-colors group"
                >
                  <Globe className="h-5 w-5 group-hover:text-portfolio-accent transition-colors" />
                  <span>LinkedIn</span>
                  <ExternalLink className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </div>
              <div className="mt-8 pt-6 border-t border-portfolio-charcoal/10">
                <p className="text-sm text-portfolio-charcoal/40">Resume (PDF) — not yet available</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-portfolio-charcoal/10">
        <div className="container mx-auto max-w-6xl text-center text-portfolio-charcoal/40 text-sm">
          <p>&copy; 2026 Sayem Ansari. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}