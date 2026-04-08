"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    title: "Employee Self-Appraisal System",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    description:
      "Government-scale performance management system with RBAC, audit trails, and GitHub Actions CI/CD pipeline.",
    year: "2026",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80",
    accent: "#c8f04c",
  },
  {
    id: "02",
    title: "Smart Traffic Management",
    tags: ["IoT", "Python", "CNN"],
    description:
      "DRDO-backed real-time accident detection system using CNN models with automatic Twilio SOS alerts.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=600&auto=format&fit=crop&q=80",
    accent: "#ff6b35",
  },
  {
    id: "03",
    title: "GoBuild Official Website",
    tags: ["React", "Tailwind CSS"],
    description:
      "Responsive official website with optimized UX and performance scores. Live in production.",
    year: "2025",
    link: "https://www.gobuild.in",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80",
    accent: "#f0a500",
  },
  {
    id: "04",
    title: "FoodEase",
    tags: ["MERN Stack"],
    description:
      "Full-stack food delivery app with cart, smart filters, JWT authentication, and real-time updates.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&auto=format&fit=crop&q=80",
    accent: "#9b8cff",
  },
  {
    id: "05",
    title: "Dogri POS Tagging",
    tags: ["Python", "NLP", "ML"],
    description:
      "Machine learning pipeline for part-of-speech tagging of Dogri — a low-resource Indian language.",
    year: "2024",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&auto=format&fit=crop&q=80",
    accent: "#60d0e4",
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: titleRef.current, start: "top 85%" },
      }
    );

    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 92%" },
        }
      );
    });
  }, []);

  // Floating image on hover
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imgRef.current) return;
    const x = e.clientX;
    const y = e.clientY;
    gsap.to(imgRef.current, {
      x: x - 180,
      y: y - 140,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 md:py-40 border-t border-[#1e1e1e]"
      onMouseMove={handleMouseMove}
    >
      {/* Floating project image */}
      <div
        ref={imgRef}
        className="fixed top-0 left-0 w-72 h-48 pointer-events-none z-30 overflow-hidden"
        style={{
          opacity: hovered !== null ? 1 : 0,
          transition: "opacity 0.3s ease",
        }}
      >
        {projects.map((p, i) => (
          <div
            key={p.id}
            className="absolute inset-0 transition-opacity duration-300"
            style={{ opacity: hovered === i ? 1 : 0 }}
          >
            <div
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${p.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          </div>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <span className="num-label mb-3 block">03 — Selected Work</span>
            <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] tracking-tightest text-cream">
              Featured
              <br />
              <em className="text-accent not-italic">projects</em>
            </h2>
          </div>
          <p className="text-muted max-w-xs text-sm leading-relaxed">
            Real-world systems built with performance, security, and scalability in mind.
          </p>
        </div>

        {/* Project list */}
        <ul className="flex flex-col">
          {projects.map((project, i) => (
            <li
              key={project.id}
              ref={(el) => { itemRefs.current[i] = el; }}
              className="border-t border-[#1e1e1e] group relative"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <a
                href={project.link ?? "#"}
                target={project.link ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 py-8 px-4 -mx-4 hover:bg-[#0f0f0f] transition-colors duration-300"
                style={{ cursor: "none" }}
              >
                {/* Left */}
                <div className="flex items-start md:items-center gap-4 md:gap-10 flex-1 min-w-0">
                  <span className="num-label hidden md:block shrink-0 pt-1">{project.id}</span>
                  <div className="flex flex-col gap-2 min-w-0">
                    <h3
                      className="font-display text-xl md:text-3xl lg:text-4xl font-semibold tracking-tight text-cream group-hover:text-accent transition-colors duration-300 truncate"
                    >
                      {project.title}
                    </h3>
                    <p className="text-muted text-sm hidden md:block max-w-lg leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-4 md:gap-8 shrink-0">
                  <div className="hidden md:flex gap-2 flex-wrap justify-end max-w-[200px]">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs border border-[#333] px-3 py-1 text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="num-label">{project.year}</span>
                  <span className="text-cream text-xl group-hover:text-accent transition-colors duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 inline-block transition-transform">
                    ↗
                  </span>
                </div>
              </a>
            </li>
          ))}
          <li className="border-t border-[#1e1e1e]" />
        </ul>
      </div>
    </section>
  );
}
