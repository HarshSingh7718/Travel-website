"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const card1Ref = useRef<HTMLDivElement>(null);
  const card2Ref = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const card3Ref = useRef<HTMLDivElement>(null);
  const card4Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Header Badge & Title Entrance
      gsap.fromTo(
        headerRef.current?.children ?? [],
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        }
      );

      // 2. Center Image Reveal
      gsap.fromTo(
        imageWrapperRef.current,
        { y: 50, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrapperRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      // 3. Staggered Cards Reveal
      const cards = [
        card1Ref.current,
        card2Ref.current,
        card3Ref.current,
        card4Ref.current,
      ];
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-36 overflow-hidden"
      style={{ backgroundColor: "#f7f6f1" }}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Badge & Heading */}
        <div ref={headerRef} className="text-center mb-12 sm:mb-16 lg:mb-20">
          <div className="mb-5 sm:mb-6">
            <span
              className="inline-flex items-center px-6 py-1.5 rounded-full text-[10.5px] sm:text-[11px] font-semibold tracking-[0.18em] uppercase select-none"
              style={{
                backgroundColor: "#c6a15c",
                color: "#1a1408",
                fontFamily: "var(--font-geist-sans)",
              }}
            >
              THE STAYLY PHILOSOPHY
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] font-normal tracking-[0.045em] leading-[1.24] text-[#1a1f1c] uppercase select-none"
            style={{ fontFamily: "var(--font-cinzel), var(--font-playfair), serif" }}
          >
            <span className="block">A BETTER WAY TO</span>
            <span className="block">CHOOSE WHERE YOU</span>
            <span className="block">STAY.</span>
          </h2>
        </div>

        {/* 3-Column Layout: Left Cards | Center Photo | Right Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px_1fr] xl:grid-cols-[1fr_390px_1fr] gap-6 lg:gap-8 xl:gap-10 items-stretch">
          {/* Left Column (2 Cards) */}
          <div className="flex flex-col justify-between gap-6 sm:gap-7">
            {/* Card 1: Clear Pricing (White Background) */}
            <div
              ref={card1Ref}
              className="bg-white p-6 sm:p-7 flex flex-col items-center text-center shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-md group flex-1 justify-center"
            >
              {/* Gold Coin / Dollar Icon */}
              <div className="mb-5 flex items-center justify-center text-[#c49c57] transition-transform duration-300 group-hover:scale-110">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 sm:w-11 sm:h-11"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r="20.5"
                    stroke="#c49c57"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="16.5"
                    stroke="#c49c57"
                    strokeWidth="0.8"
                    strokeDasharray="2 2"
                  />
                  <path
                    d="M22 13V31M25.5 17.5C25.5 16.12 24.38 15 23 15H20.5C19.12 15 18 16.12 18 17.5C18 18.88 19.12 20 20.5 20H23.5C24.88 20 26 21.12 26 22.5C26 23.88 24.88 25 23.5 25H20C18.62 25 17.5 23.88 17.5 22.5"
                    stroke="#c49c57"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3
                className="text-lg sm:text-[19px] font-serif font-normal text-[#1a1a1a] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Clear pricing
              </h3>

              <p
                className="text-[12px] sm:text-[12.5px] text-[#63605c] leading-[1.65] font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                See what you&apos;ll actually pay before booking. All local taxes
                and property fees itemized upfront.
              </p>
            </div>

            {/* Card 2: Trusted Stays (Outlined / Light Tint) */}
            <div
              ref={card2Ref}
              className="border border-[#ded6c9] bg-transparent p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-300 hover:bg-white/50 group flex-1 justify-center"
            >
              {/* Gold Shield with Checkmark Icon */}
              <div className="mb-5 flex items-center justify-center text-[#c49c57] transition-transform duration-300 group-hover:scale-110">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 sm:w-11 sm:h-11"
                >
                  <path
                    d="M22 6L9 11.5V20.5C9 28.5 14.5 35.8 22 38C29.5 35.8 35 28.5 35 20.5V11.5L22 6Z"
                    stroke="#c49c57"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M22 9.5L12 13.8V20.8C12 26.9 16.2 32.7 22 34.6C27.8 32.7 32 26.9 32 20.8V13.8L22 9.5Z"
                    stroke="#c49c57"
                    strokeWidth="0.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M17 21.5L20.5 25L27 18"
                    stroke="#c49c57"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <h3
                className="text-lg sm:text-[19px] font-serif font-normal text-[#1a1a1a] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Trusted stays
              </h3>

              <p
                className="text-[12px] sm:text-[12.5px] text-[#63605c] leading-[1.65] font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Make decisions using verified reviews and detailed property
                information inspected by our team.
              </p>
            </div>
          </div>

          {/* Center Column: AB's Abode Showcase Video */}
          <div className="flex items-center justify-center">
            <div
              ref={imageWrapperRef}
              className="relative w-full max-w-[340px] sm:max-w-[375px] lg:max-w-none h-[320px] sm:h-[360px] lg:h-[440px] overflow-hidden shadow-md bg-black"
            >
              <div
                ref={imageInnerRef}
                className="relative w-full h-full"
              >
                <video
                  src="https://res.cloudinary.com/uiiygysu/video/upload/v1797410469/slowed-fast.mp4"
                  poster="/images/stay-hotel.jpg"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  aria-label="AB's Abode Mussoorie boutique hotel showcase video"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column (2 Cards) */}
          <div className="flex flex-col justify-between gap-6 sm:gap-7">
            {/* Card 3: Flexible Booking (Outlined / Light Tint) */}
            <div
              ref={card3Ref}
              className="border border-[#ded6c9] bg-transparent p-6 sm:p-7 flex flex-col items-center text-center transition-all duration-300 hover:bg-white/50 group flex-1 justify-center"
            >
              {/* Gold Filter / Sliders Icon */}
              <div className="mb-5 flex items-center justify-center text-[#c49c57] transition-transform duration-300 group-hover:scale-110">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 sm:w-11 sm:h-11"
                >
                  <path
                    d="M10 14H34M10 22H34M10 30H34"
                    stroke="#c49c57"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="18"
                    cy="14"
                    r="3.5"
                    fill="#f7f6f1"
                    stroke="#c49c57"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="26"
                    cy="22"
                    r="3.5"
                    fill="#f7f6f1"
                    stroke="#c49c57"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="16"
                    cy="30"
                    r="3.5"
                    fill="#f7f6f1"
                    stroke="#c49c57"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>

              <h3
                className="text-lg sm:text-[19px] font-serif font-normal text-[#1a1a1a] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Flexible booking
              </h3>

              <p
                className="text-[12px] sm:text-[12.5px] text-[#63605c] leading-[1.65] font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Understand cancellation and booking conditions upfront with
                straightforward self-serve policies.
              </p>
            </div>

            {/* Card 4: Made for Your Trip (White Background) */}
            <div
              ref={card4Ref}
              className="bg-white p-6 sm:p-7 flex flex-col items-center text-center shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-md group flex-1 justify-center"
            >
              {/* Gold Glowing Lightbulb Icon */}
              <div className="mb-5 flex items-center justify-center text-[#c49c57] transition-transform duration-300 group-hover:scale-110">
                <svg
                  width="44"
                  height="44"
                  viewBox="0 0 44 44"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-10 h-10 sm:w-11 sm:h-11"
                >
                  <path
                    d="M22 6V9M12.5 12.5L14.6 14.6M31.5 12.5L29.4 14.6M8 22H11M33 22H36"
                    stroke="#c49c57"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M16 22C16 18.6863 18.6863 16 22 16C25.3137 16 28 18.6863 28 22C28 24.3 26.7 26.3 24.8 27.3C24.3 27.6 24 28.2 24 28.8V30.5H20V28.8C20 28.2 19.7 27.6 19.2 27.3C17.3 26.3 16 24.3 16 22Z"
                    stroke="#c49c57"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20 33.5H24M21 36.5H23"
                    stroke="#c49c57"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <h3
                className="text-lg sm:text-[19px] font-serif font-normal text-[#1a1a1a] mb-3"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Made for your trip
              </h3>

              <p
                className="text-[12px] sm:text-[12.5px] text-[#63605c] leading-[1.65] font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Find stays based on what matters to you—not just what&apos;s
                popular, sponsored, or generic.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
