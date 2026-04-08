"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "React.js", icon: "⚛" },
  { name: "Next.js", icon: "▲" },
  { name: "Node.js", icon: "🟩" },
  { name: "Express.js", icon: "◆" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "MySQL", icon: "🗄" },
  { name: "Prisma ORM", icon: "◈" },
  { name: "Tailwind CSS", icon: "🌊" },
  { name: "Python", icon: "🐍" },
  { name: "Java", icon: "☕" },
  { name: "JavaScript", icon: "JS" },
  { name: "GitHub Actions", icon: "⚡" },
  { name: "CI/CD", icon: "🔄" },
  { name: "REST APIs", icon: "🔗" },
];

const skills2 = [
  { name: "TypeScript", icon: "TS" },
  { name: "Docker", icon: "🐳" },
  { name: "Git", icon: "◉" },
  { name: "JWT Auth", icon: "🔐" },
  { name: "RBAC", icon: "🛡" },
  { name: "IoT", icon: "📡" },
  { name: "CNN / ML", icon: "🧠" },
  { name: "NLP", icon: "💬" },
  { name: "Linux", icon: "🐧" },
  { name: "Figma", icon: "🎨" },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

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
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 md:py-40 border-t border-[#1e1e1e] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mb-16 md:mb-24">
        <div ref={titleRef}>
          <span className="num-label mb-3 block">04 — Tech Stack</span>
          <h2 className="font-display font-bold text-[clamp(2.5rem,6vw,6rem)] leading-[0.9] tracking-tightest text-cream">
            Tools &amp;
            <br />
            <em className="text-accent not-italic">technologies</em>
          </h2>
        </div>
      </div>

      {/* Marquee row 1 */}
      <div className="mb-4 overflow-hidden">
        <div className="marquee-inner">
          {[...skills, ...skills].map((skill, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-4 border border-[#1e1e1e] mr-3 shrink-0 hover:border-accent hover:bg-[#111] transition-all duration-300 group"
            >
              <span className="text-accent text-sm font-mono">{skill.icon}</span>
              <span className="text-cream text-sm font-medium tracking-wide whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee row 2 — reverse */}
      <div className="overflow-hidden">
        <div className="marquee-inner" style={{ animationDirection: "reverse", animationDuration: "25s" }}>
          {[...skills2, ...skills2].map((skill, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-6 py-4 border border-[#1e1e1e] mr-3 shrink-0 hover:border-accent hover:bg-[#111] transition-all duration-300"
            >
              <span className="text-accent text-sm font-mono">{skill.icon}</span>
              <span className="text-cream text-sm font-medium tracking-wide whitespace-nowrap">
                {skill.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bento grid */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 mt-16 md:mt-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Frontend", items: ["React", "Next.js", "Tailwind", "TypeScript"], color: "#c8f04c" },
            { label: "Backend", items: ["Node.js", "Express", "REST APIs", "JWT"], color: "#ff6b35" },
            { label: "Database", items: ["PostgreSQL", "MySQL", "Prisma ORM"], color: "#9b8cff" },
            { label: "DevOps & Tools", items: ["GitHub Actions", "CI/CD", "Git", "Linux"], color: "#60d0e4" },
          ].map((cat) => (
            <div
              key={cat.label}
              className="bg-[#111] border border-[#1e1e1e] p-6 hover:border-[#333] transition-colors duration-300"
            >
              <div
                className="w-2 h-2 rounded-full mb-4"
                style={{ background: cat.color }}
              />
              <h4 className="font-display text-cream font-semibold mb-4 text-lg">
                {cat.label}
              </h4>
              <ul className="flex flex-col gap-2">
                {cat.items.map((item) => (
                  <li key={item} className="text-muted text-sm flex items-center gap-2">
                    <span className="text-[6px] rounded-full bg-current inline-block w-1.5 h-1.5" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
