"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EscapeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leftImageWrapperRef = useRef<HTMLDivElement>(null);
  const leftImageRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const rightImageWrapperRef = useRef<HTMLDivElement>(null);
  const rightImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Heading Reveal
      gsap.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Left Photo Reveal & Parallax
      gsap.fromTo(
        leftImageWrapperRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: leftImageWrapperRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // Parallax effect on left image inner
      if (leftImageRef.current) {
        gsap.to(leftImageRef.current, {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: leftImageWrapperRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // 3. Text and Button Stagger Reveal
      if (textBlockRef.current) {
        gsap.fromTo(
          textBlockRef.current.children,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: textBlockRef.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // 4. Right Image Reveal & subtle Parallax
      gsap.fromTo(
        rightImageWrapperRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: rightImageWrapperRef.current,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );

      if (rightImageRef.current) {
        gsap.to(rightImageRef.current, {
          yPercent: -10,
          ease: "none",
          scrollTrigger: {
            trigger: rightImageWrapperRef.current,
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
    <section
      ref={sectionRef}
      className="relative w-full bg-white text-[#111111] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Section Heading */}
        <h2
          ref={headingRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[64px] font-serif font-normal text-[#161616] tracking-[-0.025em] leading-[1.08] max-w-4xl mb-12 sm:mb-16 lg:mb-20"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Escape to our luxurious hotel
          <br className="hidden sm:inline" /> in Riyadh, Saudi Arabia.
        </h2>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-stretch">
          {/* Left Column: Big Hotel Lounge Image */}
          <div
            ref={leftImageWrapperRef}
            className="lg:col-span-7 overflow-hidden bg-neutral-100 group relative"
          >
            <div
              ref={leftImageRef}
              className="relative w-full aspect-[556/418] transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            >
              <Image
                src="/images/escape-lounge.jpg"
                alt="Luxurious hotel lobby and lounge in Riyadh with illuminated circular dome ceiling and elegant armchairs"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                priority
                className="object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Information, Button & Bottom-Right Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            {/* Top Description & CTA */}
            <div
              ref={textBlockRef}
              className="pt-1 lg:pt-8 max-w-[380px]"
            >
              <p
                className="text-[12.5px] sm:text-[13.5px] text-neutral-600 leading-[1.65] font-normal tracking-[0.01em] mb-7 font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                TheLorax, Saudi Arab offers a luxurious escape with elegant suites,
                a world-class spa, stunning pool, and exceptional dining in a serene,
                majestic setting.
              </p>

              <Link
                href="/about"
                className="group inline-flex items-center gap-3 bg-[#111111] hover:bg-neutral-800 text-white text-[11px] font-semibold tracking-[0.14em] uppercase px-7 py-3.5 transition-all duration-300 rounded-none shadow-sm"
              >
                <span>LEARN MORE ABOUT</span>
                <span className="text-sm font-light transition-transform duration-300 group-hover:translate-x-1">
                  ➔
                </span>
              </Link>
            </div>

            {/* Bottom-Right Small Reception Photo */}
            <div className="flex justify-end mt-12 lg:mt-8">
              <div
                ref={rightImageWrapperRef}
                className="w-[180px] sm:w-[210px] md:w-[240px] aspect-[160/121] overflow-hidden bg-neutral-100 relative shadow-sm group"
              >
                <div
                  ref={rightImageRef}
                  className="relative w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
                >
                  <Image
                    src="/images/escape-reception.jpg"
                    alt="Concierge and guest check-in at luxurious hotel reception in Riyadh"
                    fill
                    sizes="(max-width: 768px) 180px, 240px"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
