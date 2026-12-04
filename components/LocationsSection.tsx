"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const HOTEL_MAP_QUERY =
  "AB's Abode-A Boutique Hotel, Gandhi Chowk, Spring Rd, near 9 manzila Temple Library, The Mall Road, Mussoorie, Uttarakhand 248179";
const GOOGLE_MAPS_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  HOTEL_MAP_QUERY
)}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;
const GOOGLE_MAPS_DIRECT_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  HOTEL_MAP_QUERY
)}`;

export default function LocationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const mapWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Left Column Entrance (Headline & Copy)
      if (leftColRef.current) {
        gsap.fromTo(
          leftColRef.current.children,
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: leftColRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 2. Right Column Location Cards Entrance
      if (rightColRef.current) {
        gsap.fromTo(
          rightColRef.current.children,
          { x: 30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: rightColRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 3. Map Box Entrance
      gsap.fromTo(
        mapWrapperRef.current,
        { y: 50, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: mapWrapperRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Framed Cream Card Box */}
        <div
          className="border border-[#dcd7ce] pt-12 sm:pt-16 lg:pt-20 px-6 sm:px-12 lg:px-20 pb-28 sm:pb-36 lg:pb-44"
          style={{ backgroundColor: "#f7f6f2" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left Column: Eyebrow, Heading, Subtitle */}
            <div ref={leftColRef} className="md:col-span-6 lg:col-span-6">
              <span
                className="text-xs sm:text-[13px] font-medium tracking-wide mb-3 block"
                style={{
                  fontFamily: "var(--font-geist-sans)",
                  color: "#c0a26c",
                }}
              >
                Contact us
              </span>

              <h2
                className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#141414] tracking-tight leading-[1.15] mb-4 select-none"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Our location
              </h2>

              <p
                className="text-xs sm:text-[13.5px] text-[#66635f] leading-relaxed max-w-md font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Visit AB&apos;s Abode – A Boutique Hotel right near Gandhi Chowk and The Mall Road in Mussoorie.
              </p>
            </div>

            {/* Right Column: Hotel Address, Phone & Email */}
            <div
              ref={rightColRef}
              className="md:col-span-6 lg:col-span-6 flex flex-col gap-5 sm:gap-6"
            >
              {/* Location 1: AB's Abode Exact Address */}
              <a
                href={GOOGLE_MAPS_DIRECT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group cursor-pointer"
              >
                {/* Pin Badge */}
                <div className="w-10 h-10 rounded-xl bg-[#ede6dc] flex items-center justify-center flex-shrink-0 text-[#c0a26c] transition-transform duration-300 group-hover:scale-110 shadow-sm">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c0a26c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                    <circle cx="12" cy="9" r="2.5" />
                  </svg>
                </div>

                <div className="flex flex-col">
                  <h3
                    className="text-[15px] sm:text-base font-bold text-[#161616] leading-snug group-hover:text-[#c0a26c] transition-colors"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    AB&apos;s Abode – A Boutique Hotel
                  </h3>
                  <p
                    className="text-xs sm:text-[12.5px] text-[#736f69] font-sans mt-0.5 leading-relaxed"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    Gandhi Chowk, Spring Rd, near 9 Manzila Temple Library, The Mall Road, Mussoorie, Uttarakhand 248179
                  </p>
                </div>
              </a>

              {/* Contact 2: Phone */}
              <a
                href="tel:+919837010504"
                className="flex items-start gap-4 group cursor-pointer"
              >
                {/* Phone Badge */}
                <div className="w-10 h-10 rounded-xl bg-[#ede6dc] flex items-center justify-center flex-shrink-0 text-[#c0a26c] transition-transform duration-300 group-hover:scale-110 shadow-sm">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c0a26c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>

                <div className="flex flex-col">
                  <h3
                    className="text-[15px] sm:text-base font-bold text-[#161616] leading-snug group-hover:text-[#c0a26c] transition-colors"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    Phone
                  </h3>
                  <p
                    className="text-xs sm:text-[12.5px] text-[#736f69] font-sans mt-0.5"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    +91 9837010504
                  </p>
                </div>
              </a>

              {/* Contact 3: Email */}
              <a
                href="mailto:bhami1820@gmail.com"
                className="flex items-start gap-4 group cursor-pointer"
              >
                {/* Email Badge */}
                <div className="w-10 h-10 rounded-xl bg-[#ede6dc] flex items-center justify-center flex-shrink-0 text-[#c0a26c] transition-transform duration-300 group-hover:scale-110 shadow-sm">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#c0a26c"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </div>

                <div className="flex flex-col">
                  <h3
                    className="text-[15px] sm:text-base font-bold text-[#161616] leading-snug group-hover:text-[#c0a26c] transition-colors"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    Email
                  </h3>
                  <p
                    className="text-xs sm:text-[12.5px] text-[#736f69] font-sans mt-0.5"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    bhami1820@gmail.com
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Inset Interactive Google Map overlapping the bottom border of the cream box */}
        <div
          ref={mapWrapperRef}
          className="relative z-10 -mt-20 sm:-mt-28 lg:-mt-36 mx-4 sm:mx-12 lg:mx-20 h-[320px] sm:h-[380px] md:h-[420px] lg:h-[460px] overflow-hidden bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-neutral-200/80 rounded-none"
        >
          <iframe
            title="AB's Abode - A Boutique Hotel, Mussoorie Google Map"
            src={GOOGLE_MAPS_EMBED_URL}
            className="w-full h-full border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
