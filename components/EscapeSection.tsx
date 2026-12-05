"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function EscapeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const leftImageWrapperRef = useRef<HTMLDivElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const rightImageWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Badge & Heading Reveal
      gsap.fromTo(
        [badgeRef.current, headingRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Left Photo Reveal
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

      // 4. Right Image Reveal
      gsap.fromTo(
        rightImageWrapperRef.current,
        { y: 50, opacity: 0 },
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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-white text-[#111111] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Curated Escapes Pill Badge */}
        <div ref={badgeRef} className="mb-4 sm:mb-5">
          <span
            className="inline-flex items-center px-4.5 py-1.5 rounded-full text-xs sm:text-[12.5px] font-bold tracking-[0.16em] uppercase select-none shadow-sm"
            style={{
              backgroundColor: "#c6a15c",
              color: "#201400",
            }}
          >
            ABOUT US
          </span>
        </div>

        {/* Main Section Heading */}
        <h2
          ref={headingRef}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-[58px] xl:text-[64px] font-serif font-normal text-[#161616] tracking-[-0.025em] leading-[1.08] max-w-4xl mb-12 sm:mb-16 lg:mb-20"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Escape to our luxurious hotel
          <br className="hidden sm:inline" /> in Mussoorie, Dehradun.
        </h2>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 xl:gap-16 items-stretch">
          {/* Left Column: Big Hotel Lounge Image (100% Flush, Zero White Space) */}
          <div
            ref={leftImageWrapperRef}
            className="lg:col-span-7 relative w-full aspect-[1024/680] overflow-hidden group shadow-sm"
          >
            <Image
              src="/images/escape-valley-lounge.jpg"
              alt="AB's Abode boutique hotel panoramic lounge in Mussoorie overlooking green Himalayan valley views with velvet chaise and brass chandelier"
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              priority
              className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />
          </div>

          {/* Right Column: Information, Button & Bottom-Right Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            {/* Top Description & CTA */}
            <div
              ref={textBlockRef}
              className="pt-1 lg:pt-8 max-w-[440px]"
            >
              <p
                className="text-[15px] sm:text-[16.5px] text-neutral-700 leading-[1.7] font-normal tracking-[0.01em] mb-8 font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Enjoy a relaxing stay at AB’s Abode – A Boutique Hotel in the heart of Mussoorie, offering cozy rooms, beautiful valley views, and warm hospitality for a perfect getaway.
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

            {/* Bottom-Right Small Reception Photo (100% Flush, Zero White Space) */}
            <div className="flex justify-end mt-12 lg:mt-8">
              <div
                ref={rightImageWrapperRef}
                className="w-[180px] sm:w-[210px] md:w-[240px] aspect-[1466/1073] relative overflow-hidden shadow-sm group"
              >
                <Image
                  src="/images/reception.png"
                  alt="Concierge and guest check-in at luxurious hotel reception in Riyadh"
                  fill
                  sizes="(max-width: 768px) 180px, 240px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
