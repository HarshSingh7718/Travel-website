"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LocationsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);
  const mapWrapperRef = useRef<HTMLDivElement>(null);
  const mapInnerRef = useRef<HTMLDivElement>(null);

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

      // 3. Map Box Entrance & Parallax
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

      if (mapInnerRef.current) {
        gsap.to(mapInnerRef.current, {
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: mapWrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.2,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden">
      {/* Upper Area with Alabaster Cream Background */}
      <div
        className="pt-20 sm:pt-24 lg:pt-28 pb-16 sm:pb-20"
        style={{ backgroundColor: "#f7f6f2" }}
      >
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
            {/* Left Column: Eyebrow, Heading, Subtitle */}
            <div ref={leftColRef} className="md:col-span-6 lg:col-span-7">
              <span
                className="text-xs sm:text-[13px] font-medium tracking-wide uppercase mb-3 block"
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
                Our locations
              </h2>

              <p
                className="text-xs sm:text-[13.5px] text-[#66635f] leading-relaxed max-w-md font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Come visit our friendly team at one of our offices.
              </p>
            </div>

            {/* Right Column: Two Office Locations */}
            <div
              ref={rightColRef}
              className="md:col-span-6 lg:col-span-5 flex flex-col gap-6 sm:gap-7"
            >
              {/* Location 1: Downtown & Burj */}
              <div className="flex items-start gap-4 group cursor-pointer">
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
                    Downtown &amp; Burj
                  </h3>
                  <p
                    className="text-xs sm:text-[12.5px] text-[#736f69] font-sans mt-0.5"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    20 min drive, Via Sheikh Zayed
                  </p>
                </div>
              </div>

              {/* Location 2: Airport (DXB) */}
              <div className="flex items-start gap-4 group cursor-pointer">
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
                    Airport (DXB)
                  </h3>
                  <p
                    className="text-xs sm:text-[12.5px] text-[#736f69] font-sans mt-0.5"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    25 min drive, Direct express route
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lower Area with Map Container */}
      <div className="bg-white pb-20 sm:pb-24 lg:pb-32 -mt-6 sm:-mt-8">
        <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
          {/* Map Card */}
          <div
            ref={mapWrapperRef}
            className="relative w-full aspect-[772/328] min-h-[260px] sm:min-h-[320px] md:min-h-[380px] overflow-hidden bg-neutral-100 shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-neutral-200/80 group rounded-none"
          >
            <div
              ref={mapInnerRef}
              className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.01]"
            >
              <Image
                src="/images/locations-map.jpg"
                alt="Interactive location map showing Grand Millennium Hotel Dubai on Al Rabee'a 2 St"
                fill
                sizes="(max-width: 1240px) 100vw, 1200px"
                priority
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
