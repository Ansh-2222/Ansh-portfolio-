"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    id: "01",
    company: "NIC — JKRLM Project",
    role: "Software Developer Intern",
    period: "01/2026 — Present",
    tag: "Current",
    description:
      "Working on a government-scale employee self-appraisal system. Developing secure REST APIs with role-based access control (RBAC), database-driven workflows, and performance tracking features for large-scale government deployments.",
    stack: ["Node.js", "PostgreSQL", "REST API", "RBAC"],
    color: "#c8f04c",
  },
  {
    id: "02",
    company: "GoBuild",
    role: "Software Engineer Intern",
    period: "10/2025 — 01/2026",
    tag: "Completed",
    description:
      "Developed the official GoBuild website using React and Tailwind CSS. Improved performance metrics, ensured cross-browser compatibility, and implemented responsive UI components that elevated the brand's digital presence.",
    stack: ["React", "Tailwind CSS", "JavaScript"],
    color: "#ff6b35",
    link: "https://www.gobuild.in",
  },
  {
    id: "03",
    company: "RVS iGlobal",
    role: "IT Intern",
    period: "06/2025 — 07/2025",
    tag: "Completed",
    description:
      "Provided backend support, diagnosed and resolved bugs in production, deployed APIs, and wrote comprehensive technical documentation to improve internal development workflows.",
    stack: ["Backend", "API Deployment", "Debugging", "Documentation"],
    color: "#9b8cff",
  },
  {
    id: "04",
    company: "DRDO (CUJ)",
    role: "Research Intern",
    period: "06/2024 — 07/2024",
    tag: "Completed",
    description:
      "Built an IoT Smart Traffic Management System using Convolutional Neural Networks (CNN) for real-time accident detection. Integrated Twilio API for automatic SOS alerts to emergency services.",
    stack: ["IoT", "Python", "CNN", "Twilio API"],
    color: "#f0a500",
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Title reveal
    gsap.fromTo(
      titleRef.current,
      { y: 60, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 85%",
        },
      }
    );

    // Items stagger
    itemRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          delay: i * 0.1,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
          },
        }
      );
    });
  }, []);

  const toggle = (idx: number) => {
    const isOpen = activeIdx === idx;
    const el = contentRefs.current[idx];

    if (isOpen) {
      gsap.to(el, { height: 0, opacity: 0, duration: 0.4, ease: "power2.inOut" });
      setActiveIdx(null);
    } else {
      // Close current
      if (activeIdx !== null && contentRefs.current[activeIdx]) {
        gsap.to(contentRefs.current[activeIdx], {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: "power2.inOut",
        });
      }
      // Open new
      gsap.set(el, { height: "auto", opacity: 1 });
      const h = el?.offsetHeight ?? 0;
      gsap.fromTo(el, { height: 0, opacity: 0 }, { height: h, opacity: 1, duration: 0.5, ease: "power2.out" });
      setActiveIdx(idx);
    }
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 md:py-40 border-t border-[#1e1e1e]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Header */}
        <div ref={titleRef} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-24">
          <div>
            <span className="num-label mb-3 block">02 — Work History</span>
            <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] tracking-tightest text-cream">
              Where I&apos;ve
              <br />
              <em className="text-accent not-italic">worked</em>
            </h2>
          </div>
          <p className="text-muted max-w-xs text-sm leading-relaxed">
            Internships spanning government tech, startups, research labs — building real systems that scale.
          </p>
        </div>

        {/* Experience list */}
        <div className="flex flex-col">
          {experiences.map((exp, i) => (
            <div
              key={exp.id}
              ref={(el) => { itemRefs.current[i] = el; }}
              className="border-t border-[#1e1e1e] group"
            >
              <button
                className="w-full py-8 flex items-center justify-between gap-4 text-left hover:bg-[#111] transition-colors duration-300 px-4 -mx-4"
                onClick={() => toggle(i)}
                style={{ cursor: "none" }}
              >
                {/* Left */}
                <div className="flex items-center gap-6 md:gap-10 flex-1 min-w-0">
                  <span className="num-label hidden md:block shrink-0">{exp.id}</span>
                  <div className="flex flex-col md:flex-row md:items-center gap-1 md:gap-6 min-w-0">
                    <h3 className="font-display text-xl md:text-3xl text-cream font-semibold tracking-tight truncate group-hover:text-accent transition-colors duration-300">
                      {exp.company}
                    </h3>
                    <span className="text-muted text-sm">{exp.role}</span>
                  </div>
                </div>

                {/* Right */}
                <div className="flex items-center gap-4 md:gap-8 shrink-0">
                  <span className="num-label hidden md:block">{exp.period}</span>
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border border-[#333] transition-all duration-300 group-hover:border-accent"
                    style={{
                      transform: activeIdx === i ? "rotate(45deg)" : "rotate(0deg)",
                      transition: "transform 0.3s ease",
                    }}
                  >
                    <span className="text-cream text-lg leading-none">+</span>
                  </div>
                </div>
              </button>

              {/* Content */}
              <div
                ref={(el) => { contentRefs.current[i] = el; }}
                className="overflow-hidden"
                style={{ height: 0, opacity: 0 }}
              >
                <div className="pb-8 pl-4 md:pl-24 pr-4 flex flex-col md:flex-row gap-6 md:gap-16">
                  <p className="text-muted text-sm md:text-base leading-relaxed max-w-lg flex-1">
                    {exp.description}
                  </p>
                  <div className="flex flex-col gap-3 shrink-0">
                    <span className="num-label">Stack</span>
                    <div className="flex flex-wrap gap-2">
                      {exp.stack.map((s) => (
                        <span
                          key={s}
                          className="text-xs border border-[#333] px-3 py-1 text-muted"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                    {exp.link && (
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="num-label text-accent hover:underline mt-2 inline-flex items-center gap-1"
                        style={{ cursor: "none" }}
                      >
                        Visit Site ↗
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <div className="border-t border-[#1e1e1e]" />
        </div>
      </div>
    </section>
  );
}
