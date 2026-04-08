"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<HTMLDivElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const line3Ref = useRef<HTMLSpanElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    // Image reveal
    tl.fromTo(
      imgRef.current,
      { clipPath: "inset(100% 0% 0% 0%)" },
      { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.inOut" },
      0
    )
      .fromTo(
        imgInnerRef.current,
        { scale: 1.3 },
        { scale: 1, duration: 1.8, ease: "power4.out" },
        0
      )
      // Text lines
      .fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          stagger: 0.15,
          ease: "power4.out",
        },
        0.4
      )
      .fromTo(
        subtextRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        0.9
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        1.1
      )
      .fromTo(
        scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        1.4
      );

    // Parallax on scroll
    gsap.to(imgInnerRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });

    // Scroll indicator bounce
    const arrow = scrollRef.current?.querySelector(".scroll-arrow");
    if (arrow) {
      gsap.to(arrow, {
        y: 8,
        duration: 0.9,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut",
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-end pb-16 md:pb-24 pt-24 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#f0ece3 1px, transparent 1px), linear-gradient(90deg, #f0ece3 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 w-full">
        <div className="grid md:grid-cols-12 gap-8 items-end">
          {/* Left — Main Text */}
          <div className="md:col-span-8 flex flex-col gap-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="num-label">Available for work</span>
            </div>

            <h1 className="font-display font-bold leading-[0.88] tracking-tightest">
              <div className="reveal-mask overflow-hidden">
                <span ref={line1Ref} className="block text-[clamp(3.5rem,9vw,10rem)] text-cream">
                  Hi, I&apos;m
                </span>
              </div>
              <div className="reveal-mask overflow-hidden">
                <span ref={line2Ref} className="block text-[clamp(3.5rem,9vw,10rem)] text-accent italic">
                  Ansh Sharma
                </span>
              </div>
              <div className="reveal-mask overflow-hidden">
                <span ref={line3Ref} className="block text-[clamp(2rem,5vw,5.5rem)] text-cream/70">
                  Full-Stack Dev
                </span>
              </div>
            </h1>

            <div className="flex flex-col md:flex-row md:items-end gap-8 mt-4">
              <p
                ref={subtextRef}
                className="text-muted text-base md:text-lg max-w-md leading-relaxed font-light"
              >
                B.Tech CSE student specializing in React, Node.js, and scalable
                web architectures.
              </p>

              <div ref={ctaRef}>
                <MagneticButton
                  href="#contact"
                  label="Let's Talk"
                  className="bg-accent text-charcoal font-semibold text-sm tracking-widest uppercase px-8 py-4 inline-flex items-center gap-3 hover:bg-cream transition-colors duration-300 group"
                >
                  <span>Let&apos;s Talk</span>
                  <span className="group-hover:translate-x-1 transition-transform duration-300">
                    ↗
                  </span>
                </MagneticButton>
              </div>
            </div>
          </div>

          {/* Right — Image */}
          <div className="md:col-span-4 flex justify-end items-end">
            <div
              ref={imgRef}
              className="relative w-full max-w-[380px] aspect-[3/4] overflow-hidden"
              style={{ clipPath: "inset(100% 0% 0% 0%)" }}
            >
              <div ref={imgInnerRef} className="w-full h-full scale-110">
                {/* Placeholder image — replace with your actual photo */}
                <div
                  className="w-full h-full bg-cover bg-center bg-[#1a1a1a] flex items-center justify-center"
                  style={{
                    backgroundImage:
                      "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80')",
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent" />
                </div>
              </div>
              {/* Overlay label */}
              <div className="absolute bottom-4 left-4 right-4">
                <span className="num-label text-cream/60">
                  © Ansh Sharma, 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-16 pt-8 border-t border-[#1e1e1e] grid grid-cols-3 md:grid-cols-3 gap-8">
          {[
            { num: "4+", label: "Internships" },
            { num: "5+", label: "Projects" },
            { num: "2+", label: "Years Coding" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <span className="font-display font-bold text-3xl md:text-4xl text-cream tracking-tight">
                {s.num}
              </span>
              <span className="num-label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className="absolute bottom-8 right-8 md:right-12 flex flex-col items-center gap-2 opacity-0"
      >
        <span className="num-label" style={{ writingMode: "vertical-rl" }}>
          Scroll
        </span>
        <span className="scroll-arrow text-accent text-lg">↓</span>
      </div>
    </section>
  );
}
