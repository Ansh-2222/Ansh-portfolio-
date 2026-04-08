"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { label: "GitHub", href: "https://github.com/Ansh-2222", icon: "◈" },
  { label: "LinkedIn", href: "https://linkedin.com/in/sharmansh", icon: "◆" },
  { label: "Email", href: "mailto:sharmansh12@gmail.com", icon: "◉" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const bigTextRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    // Big text reveal
    lineRefs.current.forEach((el, i) => {
      if (!el) return;
      gsap.fromTo(
        el,
        { y: "110%" },
        {
          y: "0%",
          duration: 1.2,
          ease: "power4.out",
          delay: i * 0.15,
          scrollTrigger: {
            trigger: bigTextRef.current,
            start: "top 80%",
          },
        }
      );
    });

    gsap.fromTo(
      contentRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: contentRef.current,
          start: "top 85%",
        },
      }
    );
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-[#1e1e1e] pt-24 md:pt-40 pb-12 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        {/* Section label */}
        <span className="num-label mb-6 md:mb-10 block">05 — Get In Touch</span>

        {/* Big CTA text */}
        <div ref={bigTextRef} className="mb-16 md:mb-24">
          {["Let's Work", "Together"].map((line, i) => (
            <div key={i} className="overflow-hidden">
              <span
                ref={(el) => { lineRefs.current[i] = el; }}
                className={`block font-display font-bold tracking-tightest leading-[0.88] text-[clamp(3rem,10vw,11rem)] ${
                  i === 1 ? "text-accent italic" : "text-cream"
                }`}
                style={{ transform: "translateY(110%)" }}
              >
                {line}
              </span>
            </div>
          ))}
        </div>

        {/* Contact details grid */}
        <div
          ref={contentRef}
          className="grid md:grid-cols-3 gap-10 md:gap-16 mb-16 md:mb-24"
        >
          {/* CTA */}
          <div className="flex flex-col gap-6 md:col-span-1">
            <p className="text-muted text-base leading-relaxed max-w-sm">
              Open to full-time roles, freelance projects, and interesting collaborations. Don&apos;t hesitate to reach out.
            </p>
            <MagneticButton
              href="mailto:sharmansh12@gmail.com"
              className="bg-accent text-charcoal font-semibold text-sm tracking-widest uppercase px-8 py-4 inline-flex items-center gap-3 hover:bg-cream transition-colors duration-300 w-fit group"
            >
              <span>Say Hello</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </MagneticButton>
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-6">
            <span className="num-label">Direct Contact</span>
            <div className="flex flex-col gap-4">
              <a
                href="mailto:sharmansh12@gmail.com"
                className="text-cream hover:text-accent transition-colors duration-300 text-sm md:text-base"
                style={{ cursor: "none" }}
              >
                sharmansh12@gmail.com
              </a>
              <a
                href="tel:+917006019196"
                className="text-cream hover:text-accent transition-colors duration-300 text-sm md:text-base"
                style={{ cursor: "none" }}
              >
                +91 7006 019 196
              </a>
            </div>
          </div>

          {/* Social links */}
          <div className="flex flex-col gap-6">
            <span className="num-label">Social</span>
            <div className="flex flex-col gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-muted hover:text-cream transition-colors duration-300 group text-sm"
                  style={{ cursor: "none" }}
                >
                  <span className="text-accent">{s.icon}</span>
                  <span>{s.label}</span>
                  <span className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer bar */}
        <div className="border-t border-[#1e1e1e] pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="num-label">
            © 2026 Ansh Sharma. Designed & Built with ❤
          </span>
          <span className="num-label">Full-Stack Developer — Jammu & Kashmir, IN</span>
          <a
            href="#"
            className="num-label text-accent hover:text-cream transition-colors"
            style={{ cursor: "none" }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </section>
  );
}
