"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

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

      // Background entrance — fade in cleanly without zooming/cropping the building
      tl.fromTo(
        bgRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: "power2.out" }
      )
        .fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out" },
          "-=1.0"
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full mt-[60px] h-[70vh] min-h-[420px] md:h-[calc(100vh-60px)] md:min-h-[500px] flex flex-col items-center justify-center overflow-hidden bg-black"
    >
      {/* Background Image — mobile uses dedicated twilight facade, desktop uses full-fit view */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
      >
        <Image
          src="/images/hero-hotel-mobile.jpg"
          alt="AB's Abode - A Boutique Hotel twilight exterior in Mussoorie"
          fill
          priority
          quality={95}
          className="object-cover object-[36%_center] md:hidden"
          sizes="100vw"
        />
        <Image
          src="/images/hero-hotel.jpg"
          alt="AB's Abode - A Boutique Hotel exterior in Mussoorie"
          fill
          priority
          quality={95}
          className="hidden md:block object-fill object-center"
          sizes="100vw"
        />
      </div>

      {/* Neutral Dark Scrim Overlay for crisp text contrast */}
      <div
        ref={overlayRef}
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.58) 50%, rgba(0,0,0,0.54) 100%)",
        }}
      />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto w-full">
        {/* Solid Gold Pill Badge */}
        <div
          ref={badgeRef}
          className="mb-3.5 sm:mb-4 md:mb-6 inline-flex items-center px-3.5 py-1 md:px-4 md:py-1.5 rounded-full text-[9.5px] sm:text-[10px] md:text-[10.5px] font-bold tracking-[0.16em] uppercase select-none shadow-sm"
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
          className="text-white text-[26px] sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[64px] leading-[1.12] font-serif font-normal tracking-[-0.015em] mb-3 md:mb-5 select-none max-w-4xl drop-shadow-[0_2px_14px_rgba(0,0,0,0.75)]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Stay in Luxury with Stunning Valley Views at AB&apos;s Abode, Mussoorie
        </h1>

        {/* Subtitle Description */}
        <p
          ref={subTextRef}
          className="text-white text-xs sm:text-sm md:text-base lg:text-[17px] leading-[1.55] md:leading-[1.65] max-w-2xl mb-5 md:mb-9 font-normal select-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          Welcome to your perfect hill escape where comfort meets elegance in the heart of Mussoorie.
        </p>

        {/* Action Buttons */}
        <div
          ref={ctaRef}
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 md:gap-4"
        >
          {/* Left Navy Filled Button */}
          <Link
            href="/stays"
            className="inline-flex items-center justify-center px-5 py-2.5 sm:px-7 sm:py-3 md:px-8 md:py-3.5 text-xs sm:text-[13px] font-semibold tracking-wide rounded-[6px] text-white transition-all duration-300 hover:brightness-125 shadow-sm"
            style={{ backgroundColor: "#001f4c" }}
          >
            Find Your Stay
          </Link>

          {/* Right Solid Off-White Button */}
          <Link
            href="/destinations"
            className="inline-flex items-center justify-center px-5 py-2.5 sm:px-7 sm:py-3 md:px-8 md:py-3.5 text-xs sm:text-[13px] font-semibold tracking-wide rounded-[6px] text-[#1a1a1a] transition-all duration-300 hover:bg-white shadow-sm"
            style={{ backgroundColor: "#f7f6f1" }}
          >
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>
  );
}
