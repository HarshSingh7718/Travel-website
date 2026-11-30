"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";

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
      const tl = gsap.timeline({ delay: 0.5 });

      // Background Ken Burns effect on entrance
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

      // Parallax on scroll — background moves slower than content
      gsap.to(bgRef.current, {
        yPercent: 25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Fade out content on scroll
      gsap.to([headingRef.current, subTextRef.current, ctaRef.current, badgeRef.current], {
        yPercent: -20,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "20% top",
          end: "60% top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden"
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

      {/* Dark Overlay — gradient from dark-green at top + general dark */}
      <div
        ref={overlayRef}
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(10,25,15,0.72) 0%, rgba(10,20,12,0.55) 50%, rgba(5,15,8,0.70) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full">
        {/* Badge */}
        <div
          ref={badgeRef}
          className="mb-5 inline-flex items-center px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase"
          style={{
            backgroundColor: "rgba(201,168,76,0.18)",
            border: "1px solid #c9a84c",
            color: "#c9a84c",
          }}
        >
          Boutique Curations • Volume XXIV
        </div>

        {/* Main Heading */}
        <h1
          ref={headingRef}
          className="text-white text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] leading-tight font-bold mb-5"
          style={{ fontFamily: "var(--font-playfair)", fontStyle: "italic" }}
        >
          Stay somewhere worth remembering.
        </h1>

        {/* Sub Text */}
        <p
          ref={subTextRef}
          className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl mb-8 font-normal"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          Discover stays that match your destination, budget, and travel
          style—with clear prices and everything you need to book confidently.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            className="px-8 py-3 text-sm font-semibold tracking-wide rounded-sm text-white border-0 h-12"
            style={{ backgroundColor: "#2a7a5a" }}
          >
            Find Your Stay
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="px-8 py-3 text-sm font-semibold tracking-wide rounded-sm bg-transparent text-white border-white hover:bg-white/10 hover:text-white h-12"
          >
            Explore Destinations
          </Button>
        </div>
      </div>
    </section>
  );
}
