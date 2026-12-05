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
  slotMarginClass: string;
}

const BACK_ROOMS: RoomItem[] = [
  {
    id: "wardrobe-bath",
    title: "En-Suite & Vanity",
    category: "In-Room Comforts",
    src: "/images/suite-room-4.jpg",
    aspectClass:
      "w-[85px] sm:w-[105px] md:w-[125px] h-[135px] sm:h-[165px] md:h-[190px] -translate-y-2",
    slotMarginClass: "mr-[245px] sm:mr-[345px] md:mr-[430px]",
  },
  {
    id: "valley-bay",
    title: "Corner Valley Sitting Bay",
    category: "Hillside Retreat",
    src: "/images/suite-room-5.jpg",
    aspectClass:
      "w-[115px] sm:w-[145px] md:w-[175px] h-[115px] sm:h-[145px] md:h-[175px] translate-y-2",
    slotMarginClass: "mr-[210px] sm:mr-[285px] md:mr-[365px]",
  },
  {
    id: "garden-window",
    title: "Serene Garden View",
    category: "Classic Rooms",
    src: "/images/suite-room-6.jpg",
    aspectClass:
      "w-[115px] sm:w-[145px] md:w-[175px] h-[115px] sm:h-[145px] md:h-[175px] -translate-y-1",
    slotMarginClass: "mr-[280px] sm:mr-[370px] md:mr-[490px]",
  },
];

const FRONT_ROOMS: RoomItem[] = [
  {
    id: "luxury-king",
    title: "AB's Signature Valley Suite",
    category: "Signature Collection",
    src: "/images/suite-room-3.jpg",
    aspectClass:
      "w-[210px] sm:w-[270px] md:w-[325px] h-[265px] sm:h-[335px] md:h-[405px]",
    slotMarginClass: "mr-[150px] sm:mr-[210px] md:mr-[280px]",
  },
  {
    id: "panoramic-window",
    title: "Panoramic Mussoorie Lounge",
    category: "Scenic Suites",
    src: "/images/suite-room-2.jpg",
    aspectClass:
      "w-[175px] sm:w-[220px] md:w-[260px] h-[215px] sm:h-[270px] md:h-[320px]",
    slotMarginClass: "mr-[150px] sm:mr-[210px] md:mr-[280px]",
  },
  {
    id: "executive-lounge",
    title: "Deluxe King Bedroom & Lounge",
    category: "Premier Collection",
    src: "/images/suite-room-1.jpg",
    aspectClass:
      "w-[215px] sm:w-[275px] md:w-[335px] h-[265px] sm:h-[335px] md:h-[405px]",
    slotMarginClass: "mr-[150px] sm:mr-[210px] md:mr-[280px]",
  },
];

const REPEAT_COPIES = [0, 1, 2, 3];

function SuiteCard({
  room,
  layer,
}: {
  room: RoomItem;
  layer: "back" | "front";
}) {
  const isBack = layer === "back";
  return (
    <div
      className={`suite-card pointer-events-auto flex-shrink-0 relative overflow-hidden bg-black/25 group transition-shadow duration-500 ease-out ${
        isBack
          ? "shadow-lg shadow-black/35 hover:shadow-2xl hover:shadow-black/55 opacity-90 hover:opacity-100"
          : "shadow-[0_14px_34px_rgba(0,0,0,0.42)] hover:shadow-[0_20px_44px_rgba(0,0,0,0.58)]"
      } ${room.aspectClass} ${room.slotMarginClass}`}
    >
      <Image
        src={room.src}
        alt={room.title}
        fill
        sizes={isBack ? "(max-width: 768px) 30vw, 15vw" : "(max-width: 768px) 60vw, 28vw"}
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
      />

      <div
        className={`absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end ${
          isBack ? "p-2.5 sm:p-3" : "p-3 sm:p-4"
        }`}
      >
        <span
          className={`tracking-widest uppercase text-[#f0f3d8]/75 font-sans truncate ${
            isBack ? "text-[8px] sm:text-[9px]" : "text-[10px]"
          }`}
        >
          {room.category}
        </span>
        <span
          className={`text-white font-serif truncate ${
            isBack ? "text-[11px] sm:text-xs" : "text-xs sm:text-sm"
          }`}
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {room.title}
        </span>
      </div>
    </div>
  );
}

export default function SuitesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const backTrackRef = useRef<HTMLDivElement>(null);
  const frontTrackRef = useRef<HTMLDivElement>(null);
  const backTweenRef = useRef<gsap.core.Tween | null>(null);
  const frontTweenRef = useRef<gsap.core.Tween | null>(null);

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

      // 2. Gallery Stage Reveal
      if (galleryRef.current) {
        gsap.fromTo(
          galleryRef.current,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: galleryRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 3. Multi-plane horizontal motion:
      // Smaller backed images glide steadily in the background layer (24s per cycle),
      // while larger foreground images move horizontally a little faster (18s per cycle).
      if (backTrackRef.current) {
        backTweenRef.current = gsap.fromTo(
          backTrackRef.current,
          { xPercent: -25 },
          {
            xPercent: -50,
            duration: 24,
            ease: "none",
            repeat: -1,
            force3D: true,
          }
        );
      }

      if (frontTrackRef.current) {
        frontTweenRef.current = gsap.fromTo(
          frontTrackRef.current,
          { xPercent: -22.5 },
          {
            xPercent: -47.5,
            duration: 18,
            ease: "none",
            repeat: -1,
            force3D: true,
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleGalleryMouseEnter = () => {
    const tweens = [backTweenRef.current, frontTweenRef.current].filter(Boolean);
    if (tweens.length > 0) {
      gsap.to(tweens, { timeScale: 0.28, duration: 0.6, ease: "power2.out" });
    }
  };

  const handleGalleryMouseLeave = () => {
    const tweens = [backTweenRef.current, frontTweenRef.current].filter(Boolean);
    if (tweens.length > 0) {
      gsap.to(tweens, { timeScale: 1, duration: 0.6, ease: "power2.out" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-36 overflow-x-clip"
      style={{ backgroundColor: "#001333" }}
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
              color: "#c8d3e3",
            }}
          >
            TheLorax, Saudi Arab, spans 64 acres of lush gardens with luxurious
            accommodations, fine dining, and 72,000 square feet of event space,
            offering unmatched amenities for discerning travelers.
          </p>
        </div>
      </div>

      {/* Full-Bleed Dual-Plane Horizontal Parallax Gallery */}
      <div
        ref={galleryRef}
        onMouseEnter={handleGalleryMouseEnter}
        onMouseLeave={handleGalleryMouseLeave}
        className="relative w-full h-[290px] sm:h-[360px] md:h-[430px] overflow-x-clip overflow-y-visible select-none"
      >
        {/* Back Layer: Smaller backed suite & room cards moving slower */}
        <div className="absolute inset-0 z-10 flex items-center pointer-events-none">
          <div
            ref={backTrackRef}
            className="flex items-center w-max will-change-transform"
          >
            {REPEAT_COPIES.map((copyIdx) =>
              BACK_ROOMS.map((room) => (
                <SuiteCard key={`back-${copyIdx}-${room.id}`} room={room} layer="back" />
              ))
            )}
          </div>
        </div>

        {/* Front Layer: Larger foreground suite cards gliding slightly faster */}
        <div className="absolute inset-0 z-20 flex items-center pointer-events-none">
          <div
            ref={frontTrackRef}
            className="flex items-center w-max will-change-transform"
          >
            {REPEAT_COPIES.map((copyIdx) =>
              FRONT_ROOMS.map((room) => (
                <SuiteCard key={`front-${copyIdx}-${room.id}`} room={room} layer="front" />
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
