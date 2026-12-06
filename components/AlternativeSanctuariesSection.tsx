"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BoutiqueHotel {
  id: string;
  title: string;
  image: string;
}

const BOUTIQUE_HOTELS: BoutiqueHotel[] = [
  {
    id: "natures-lap-experience",
    title: "Nature's Lap Hotel Experience",
    image: "/images/services-new-1.jpg",
  },
  {
    id: "hygienic-food-rooms",
    title: "Hygienic Food and Rooms",
    image: "/images/services-new-2.jpg",
  },
  {
    id: "corporate-conference-facilities",
    title: "Corporate and Conference Facilities",
    image: "/images/services-new-3.jpg",
  },
  {
    id: "artisanal-bakery-buffet",
    title: "Artisanal Bakery & Fresh Buffet",
    image: "/images/services-new-4.jpg",
  },
  {
    id: "evening-valley-lounge",
    title: "Twilight Valley View Lounge",
    image: "/images/services-new-5.jpg",
  },
  {
    id: "rooftop-terrace",
    title: "Scenic Rooftop Terrace Dining",
    image: "/images/services-new-6.jpg",
  },
];

export default function AlternativeSanctuariesSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = BOUTIQUE_HOTELS.length;

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const isFirstRenderRef = useRef(true);
  const isAnimatingRef = useRef(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header entrance
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: headerRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 2. Hotel Cards staggered entrance
      const cards = cardsRef.current?.querySelectorAll(".hotel-card");
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: cardsRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 3. Bottom carousel control entrance
      if (navRef.current) {
        gsap.fromTo(
          navRef.current,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: navRef.current,
              start: "top 92%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    if (cardsRef.current) {
      cardsRef.current.scrollLeft = 0;
    }

    const cards = cardsRef.current?.querySelectorAll(".hotel-card");
    if (cards && cards.length > 0) {
      gsap.fromTo(
        cards,
        { opacity: 0, x: 28 },
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
          stagger: 0.06,
          ease: "power3.out",
          onComplete: () => {
            isAnimatingRef.current = false;
          },
        }
      );
    } else {
      isAnimatingRef.current = false;
    }
  }, [currentSlide]);

  const handleNext = () => {
    if (isAnimatingRef.current) return;
    const nextIdx = (currentSlide + 1) % totalSlides;
    const cards = cardsRef.current?.querySelectorAll(".hotel-card");

    if (cards && cards.length > 0) {
      isAnimatingRef.current = true;
      gsap.to(cards, {
        opacity: 0,
        x: -24,
        duration: 0.22,
        stagger: 0.04,
        ease: "power2.in",
        onComplete: () => {
          setCurrentSlide(nextIdx);
        },
      });
    } else {
      setCurrentSlide(nextIdx);
    }
  };

  const visibleHotels = [0, 1, 2].map(
    (offset) => BOUTIQUE_HOTELS[(currentSlide + offset) % totalSlides]
  );
  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-36 overflow-hidden"
      style={{ backgroundColor: "#f7f6f1" }}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header Block: Badge, Title, Subtitle */}
        <div ref={headerRef} className="mb-12 sm:mb-16">
          {/* Badge */}
          <div className="inline-block mb-4">
            <span
              className="inline-flex items-center px-6 py-1.5 rounded-full text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase select-none"
              style={{
                backgroundColor: "#c6a15c",
                color: "#1a1408",
                fontFamily: "var(--font-geist-sans)",
              }}
            >
              SERVICES
            </span>
          </div>

          {/* Headline */}
          <h2
            className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-serif font-normal text-[#141414] tracking-[-0.015em] leading-[1.12] mb-3 select-none"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            You might also like
          </h2>

          {/* Subtitle */}
          <p
            className="text-xs sm:text-[13px] text-[#63605c] font-sans"
            style={{ fontFamily: "var(--font-geist-sans)" }}
          >
            Handpicked boutique hotels with similar ratings in Dubai
          </p>
        </div>

        {/* 3 Service Cards: Horizontal scroll on mobile, 3-col grid on desktop */}
        <div
          ref={cardsRef}
          className="flex flex-nowrap overflow-x-auto snap-x snap-mandatory gap-4 pb-2 -mx-6 px-6 md:mx-0 md:px-0 md:pb-0 md:overflow-visible md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-8 items-stretch no-scrollbar"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          {visibleHotels.map((hotel) => (
            <div
              key={hotel.id}
              className="hotel-card flex-shrink-0 w-[78vw] sm:w-[320px] md:w-auto snap-start bg-white rounded-[22px] sm:rounded-[26px] p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all duration-500 group"
            >
              {/* Image Container */}
              <div className="relative w-full aspect-[292/218] rounded-[18px] sm:rounded-[22px] overflow-hidden mb-4 select-none">
                <Image
                  src={hotel.image}
                  alt={hotel.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Body Content */}
              <div className="px-1.5 pb-1">
                {/* Title & Arrow Button */}
                <div className="flex items-center justify-between gap-3 min-h-[48px]">
                  <h3
                    className="text-[17px] sm:text-[18px] font-serif font-normal text-[#141414] leading-snug group-hover:text-[#c49c57] transition-colors"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {hotel.title}
                  </h3>

                  <Link
                    href={`/stays/${hotel.id}`}
                    className="w-8 h-8 rounded-full border border-[#ded6c9] flex items-center justify-center text-[#141414] group-hover:bg-[#141414] group-hover:text-white transition-all duration-300 flex-shrink-0"
                    aria-label={`View ${hotel.title}`}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Centered Bottom Carousel Controls: "1/6", progress line, "Next >" */}
        <div
          ref={navRef}
          className="mt-12 sm:mt-14 flex items-center justify-center gap-5 sm:gap-7 select-none leading-none"
        >
          <span className="text-xs sm:text-sm font-medium tracking-wide text-[#111111]">
            {currentSlide + 1}/{totalSlides}
          </span>

          <div
            className="relative w-32 sm:w-44 md:w-52 h-[2px] bg-neutral-300/80 overflow-hidden cursor-pointer"
            onClick={handleNext}
            title="Click for next service"
          >
            <div
              className="absolute left-0 top-0 h-full transition-all duration-500 ease-out"
              style={{
                width: `${progressPercent}%`,
                backgroundColor: "#111111",
              }}
            />
          </div>

          <button
            onClick={handleNext}
            className="text-xs sm:text-sm font-medium text-neutral-600 hover:text-[#111111] transition-colors flex items-center gap-1.5 group cursor-pointer"
            aria-label="Next service"
          >
            <span>Next</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5">
              &gt;
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
