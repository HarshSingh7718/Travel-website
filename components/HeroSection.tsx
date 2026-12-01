"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ delay: 0.3 });

      // Background entrance
      tl.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0 },
        { scale: 1.05, opacity: 1, duration: 1.8, ease: "power2.out" }
      )
        .fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out" },
          "-=1.5"
        )
        .fromTo(
          badgeRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "back.out(1.7)" },
          "-=0.6"
        )
        .fromTo(
          headingRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          subTextRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current?.children ?? [],
          { y: 20, opacity: 0, scale: 0.95 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: "back.out(1.5)",
          },
          "-=0.3"
        );

      // Parallax on scroll — background moves gently with scroll
      gsap.to(bgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[620px] flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <Image
          src="/images/hero-bg.jpg"
          alt="Mountain landscape background"
          fill
          priority
          quality={95}
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Dark Overlay — high-end cinema gradient */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(12,28,18,0.72) 0%, rgba(10,22,14,0.55) 50%, rgba(6,16,10,0.72) 100%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full">
        {/* Solid Gold Pill Badge */}
        <div
          ref={badgeRef}
          className="mb-6 inline-flex items-center px-4 py-1.5 rounded-full text-[10px] sm:text-[10.5px] font-bold tracking-[0.16em] uppercase select-none shadow-sm"
          style={{
            backgroundColor: "#cba05c",
            color: "#2b1900",
          }}
        >
          Boutique Curations • Volume XXIV
        </div>

        {/* Upright Serif Headline */}
        <h1
          ref={headingRef}
          className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[64px] leading-[1.12] font-serif font-normal tracking-[-0.015em] mb-5 select-none max-w-4xl"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Stay in Luxury with Stunning Valley Views at AB&apos;s Abode, Mussoorie
        </h1>

        {/* Subtitle Description */}
        <p
          ref={subTextRef}
          className="text-white/90 text-sm sm:text-base lg:text-[17px] leading-[1.65] max-w-2xl mb-9 font-normal select-none"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          Welcome to your perfect hill escape where comfort meets elegance in the heart of Mussoorie.
        </p>

        {/* Action Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4"
        >
          {/* Left Teal Filled Button */}
          <Link
            href="/stays"
            className="inline-flex items-center justify-center px-7 py-3 sm:px-8 sm:py-3.5 text-xs sm:text-[13px] font-semibold tracking-wide rounded-[6px] text-white transition-all duration-300 hover:brightness-110 shadow-sm"
            style={{ backgroundColor: "#42655e" }}
          >
            Find Your Stay
          </Link>

          {/* Right Solid Off-White Button */}
          <Link
            href="/destinations"
            className="inline-flex items-center justify-center px-7 py-3 sm:px-8 sm:py-3.5 text-xs sm:text-[13px] font-semibold tracking-wide rounded-[6px] text-[#1a1a1a] transition-all duration-300 hover:bg-white shadow-sm"
            style={{ backgroundColor: "#f7f6f1" }}
          >
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}
