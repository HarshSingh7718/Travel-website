"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface HotelDetailItem {
  id: string;
  label: string;
  value: string | string[];
  icon: React.ReactNode;
}

const HOTEL_DETAILS: HotelDetailItem[] = [
  {
    id: "checkin",
    label: "CHECK IN – CHECK OUT",
    value: ["Check-in from 3:00 pm", "Check-out until noon"],
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    id: "rooms",
    label: "ROOMS & SUITES",
    value: "265 rooms and 31 plush suites",
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2 4v16M2 8h20v12M2 17h20M6 8v3M10 8v3" />
      </svg>
    ),
  },
  {
    id: "temp",
    label: "CURRENT TEMPERATURE",
    value: "23.01°c",
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z" />
      </svg>
    ),
  },
  {
    id: "dining",
    label: "DINING",
    value: "5 restaurants and bars",
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2v20M6 2v7a3 3 0 0 0 3 3v8M10 2v7a3 3 0 0 1-3 3M6 2h4" />
      </svg>
    ),
  },
  {
    id: "wellness",
    label: "WELLNESS",
    value: "J Wellness Circle",
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 3a9 9 0 0 0-9 9c0 4.97 4.03 9 9 9s9-4.03 9-9a9 9 0 0 0-9-9z" />
        <path d="M12 8c-2.2 0-4 1.8-4 4s4 6 4 6 4-3.8 4-6-1.8-4-4-4z" />
      </svg>
    ),
  },
  {
    id: "essentials",
    label: "HOTEL ESSENTIALS",
    value: "GST/TIN: N/A",
    icon: (
      <svg
        width="13"
        height="13"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="4" y="2" width="16" height="20" rx="2" />
        <line x1="8" y1="6" x2="16" y2="6" />
        <line x1="8" y1="10" x2="16" y2="10" />
        <line x1="8" y1="14" x2="12" y2="14" />
      </svg>
    ),
  },
];

export default function HotelDetailsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Heading & Button reveal
      gsap.fromTo(
        headingRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        buttonRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: buttonRef.current,
            start: "top 92%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Details rows staggered reveal
      const items = listRef.current?.querySelectorAll(".hotel-detail-row");
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 82%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-36 bg-white overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Heading and Bottom Button */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h2
                ref={headingRef}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-serif font-normal text-[#141414] tracking-[-0.025em] leading-[1.08] select-none"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Hotel Details
              </h2>
            </div>

            {/* Bottom Button */}
            <div ref={buttonRef} className="mt-12 lg:mt-0 pt-4">
              <Link
                href="/book"
                className="group inline-flex items-center gap-3 bg-[#111111] hover:bg-neutral-800 text-white text-[11px] font-semibold tracking-[0.14em] uppercase px-7 py-3.5 transition-all duration-300 rounded-none shadow-sm"
              >
                <span>BOOKING NOW</span>
                <span className="text-sm font-light transition-transform duration-300 group-hover:translate-x-1">
                  ➔
                </span>
              </Link>
            </div>
          </div>

          {/* Right Column: Hotel Specifications List */}
          <div ref={listRef} className="lg:col-span-7 flex flex-col">
            {HOTEL_DETAILS.map((item) => (
              <div
                key={item.id}
                className="hotel-detail-row border-t border-[#e8e6e3] last:border-b py-5 sm:py-6 transition-colors duration-300 hover:bg-neutral-50/60 group"
              >
                {/* Metadata Label & Icon */}
                <div className="flex items-center gap-2 mb-2 text-[#968487]">
                  <span className="flex-shrink-0 transition-transform duration-300 group-hover:scale-110">
                    {item.icon}
                  </span>
                  <span
                    className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    {item.label}
                  </span>
                </div>

                {/* Value Text */}
                <div className="pl-5 sm:pl-5">
                  {Array.isArray(item.value) ? (
                    item.value.map((val, idx) => (
                      <p
                        key={idx}
                        className="text-xl sm:text-2xl lg:text-[25px] font-serif font-normal text-[#161616] leading-[1.25] tracking-[-0.015em]"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {val}
                      </p>
                    ))
                  ) : (
                    <p
                      className="text-xl sm:text-2xl lg:text-[25px] font-serif font-normal text-[#161616] leading-[1.25] tracking-[-0.015em]"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {item.value}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
