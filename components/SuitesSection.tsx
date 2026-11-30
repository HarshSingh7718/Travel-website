"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface RoomItem {
  id: string;
  title: string;
  category: string;
  src: string;
  aspectClass: string;
  widthPx: number;
  heightPx: number;
}

const ROOMS: RoomItem[] = [
  {
    id: "balcony",
    title: "Lagoon View Room",
    category: "Classic Collection",
    src: "/images/suite-balcony.jpg",
    aspectClass: "w-[80px] sm:w-[100px] h-[130px] sm:h-[155px]",
    widthPx: 57,
    heightPx: 116,
  },
  {
    id: "canopy",
    title: "Royal Arabian Canopy Suite",
    category: "Signature Collection",
    src: "/images/suite-canopy.jpg",
    aspectClass: "w-[240px] sm:w-[290px] md:w-[320px] h-[300px] sm:h-[360px] md:h-[400px]",
    widthPx: 221,
    heightPx: 274,
  },
  {
    id: "ornate",
    title: "Imperial Palace Suite",
    category: "Heritage Suites",
    src: "/images/suite-ornate.jpg",
    aspectClass: "w-[130px] sm:w-[155px] md:w-[170px] h-[130px] sm:h-[155px] md:h-[170px]",
    widthPx: 116,
    heightPx: 116,
  },
  {
    id: "modern",
    title: "Executive Minimalist Room",
    category: "Contemporary Deluxe",
    src: "/images/suite-modern.jpg",
    aspectClass: "w-[190px] sm:w-[230px] md:w-[255px] h-[235px] sm:h-[285px] md:h-[315px]",
    widthPx: 173,
    heightPx: 216,
  },
  {
    id: "penthouse",
    title: "Skyline Sunset Penthouse",
    category: "Panoramic Suites",
    src: "/images/suite-penthouse.jpg",
    aspectClass: "w-[130px] sm:w-[155px] md:w-[170px] h-[130px] sm:h-[155px] md:h-[170px]",
    widthPx: 116,
    heightPx: 116,
  },
  {
    id: "lime",
    title: "Presidential Garden Suite",
    category: "Premier Collection",
    src: "/images/suite-lime.jpg",
    aspectClass: "w-[250px] sm:w-[300px] md:w-[340px] h-[300px] sm:h-[360px] md:h-[400px]",
    widthPx: 204,
    heightPx: 274,
  },
];

export default function SuitesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Entrance
      gsap.fromTo(
        headerRef.current?.children ?? [],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Room Cards Stagger Reveal
      const cards = galleryRef.current?.querySelectorAll(".suite-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.2,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: galleryRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );

        // 3. Subtle Parallax effect across alternating card heights on scroll
        cards.forEach((card, i) => {
          const speed = (i % 2 === 0 ? 1 : -1) * 20;
          gsap.to(card, {
            y: speed,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          });
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-36 overflow-hidden"
      style={{ backgroundColor: "#172a26" }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Block: Title & Subtitle */}
        <div ref={headerRef} className="text-center max-w-2xl mx-auto mb-16 sm:mb-20 lg:mb-24">
          <h2
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-serif font-normal tracking-[-0.015em] leading-[1.08] mb-6 select-none"
            style={{
              fontFamily: "var(--font-playfair)",
              color: "#f0f3d8",
            }}
          >
            Suites and Rooms
          </h2>

          <p
            className="text-[12px] sm:text-[13px] md:text-[13.5px] leading-[1.7] font-normal tracking-[0.015em] max-w-[620px] mx-auto"
            style={{
              fontFamily: "var(--font-geist-sans)",
              color: "#c7d2c9",
            }}
          >
            TheLorax, Saudi Arab, spans 64 acres of lush gardens with luxurious
            accommodations, fine dining, and 72,000 square feet of event space,
            offering unmatched amenities for discerning travelers.
          </p>
        </div>

        {/* Gallery Strip: Asymmetrical Room Arrangement */}
        <div className="relative w-full">
          {/* Scrollable / Centered container */}
          <div
            ref={galleryRef}
            className="flex items-center justify-start lg:justify-center gap-4 sm:gap-6 md:gap-7 lg:gap-8 overflow-x-auto pb-6 scrollbar-none no-scrollbar select-none"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
            }}
          >
            {ROOMS.map((room) => (
              <div
                key={room.id}
                className={`suite-card flex-shrink-0 relative overflow-hidden bg-black/20 group transition-all duration-500 ease-out hover:shadow-2xl hover:shadow-black/60 ${room.aspectClass}`}
              >
                <Image
                  src={room.src}
                  alt={room.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 30vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle luxury overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4">
                  <span className="text-[10px] tracking-widest uppercase text-[#f0f3d8]/70 font-sans">
                    {room.category}
                  </span>
                  <span
                    className="text-white text-xs sm:text-sm font-serif truncate"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {room.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
