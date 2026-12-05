"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface DiningSlide {
  id: number;
  titleLines: string[];
  description: string;
  image: string;
  alt: string;
}

const DINING_SLIDES: DiningSlide[] = [
  {
    id: 1,
    titleLines: ["Elegance at", "the Heart", "of Dining"],
    description:
      "Warm timber lighting, glasshouse views, and heartfelt Mussoorie hospitality shared with family and friends.",
    image: "/images/dining-1.jpg",
    alt: "AB's Abode terrace lounge overlooking the warm illuminated glass dining pavilion",
  },
  {
    id: 2,
    titleLines: ["Artisanal", "Buffet &", "Fresh Fare"],
    description:
      "Handcrafted seasonal spreads, fresh orchard fruits, and gourmet selections curated daily by our kitchen.",
    image: "/images/dining-2.jpg",
    alt: "Illuminated onyx buffet counter with fresh fruits, artisan jars, and warm brass pendant lamps",
  },
  {
    id: 3,
    titleLines: ["The Glass", "Pavilion", "& Evening Hall"],
    description:
      "Dine beneath glowing architectural beams surrounded by cool mountain breezes and serene twilight views.",
    image: "/images/dining-3.jpg",
    alt: "Evening dining pavilion with timber ceiling beams, warm recessed lighting, and plush lounge seating",
  },
  {
    id: 4,
    titleLines: ["Panoramic", "Valley Lounge", "& Tea Bay"],
    description:
      "Relax by floor-to-ceiling windows with freshly brewed Himalayan teas overlooking green Mussoorie hills.",
    image: "/images/dining-4.jpg",
    alt: "Corner sunlit sitting lounge with velvet chaise and panoramic Mussoorie mountain views",
  },
  {
    id: 5,
    titleLines: ["Private Suite", "In-Room", "Dining"],
    description:
      "Enjoy unhurried breakfasts and warm evening meals served directly in the comfort of your boutique suite.",
    image: "/images/dining-5.jpg",
    alt: "Boutique king bedroom suite with warm wood finishes and soft bedside lighting",
  },
  {
    id: 6,
    titleLines: ["Spacious", "Events &", "Gathering Hall"],
    description:
      "Clean, airy covered terrace and event concourse tailored for group retreats, welcomes, and celebrations.",
    image: "/images/dining-6.jpg",
    alt: "Spacious modern covered hotel terrace and event gathering hall",
  },
];

export default function DiningSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = DINING_SLIDES.length;

  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const sliderNavRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Entrance animations on initial scroll
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        headingRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
        .fromTo(
          descRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.6"
        )
        .fromTo(
          ctaRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          sliderNavRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
          "-=0.5"
        )
        .fromTo(
          imageWrapperRef.current,
          { y: 60, opacity: 0, scale: 0.97 },
          { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
          "-=0.8"
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Slide transition animation
  const handleNext = () => {
    const nextIdx = (currentSlide + 1) % totalSlides;

    // Animate text & image transition smoothly
    if (headingRef.current && imageInnerRef.current && descRef.current) {
      gsap.to([headingRef.current, descRef.current], {
        opacity: 0,
        y: -15,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          setCurrentSlide(nextIdx);
          gsap.fromTo(
            [headingRef.current, descRef.current],
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" }
          );
        },
      });

      gsap.to(imageInnerRef.current, {
        opacity: 0.3,
        scale: 1.02,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          gsap.fromTo(
            imageInnerRef.current,
            { opacity: 0.3, scale: 1.05 },
            { opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
          );
        },
      });
    } else {
      setCurrentSlide(nextIdx);
    }
  };

  const slide = DINING_SLIDES[currentSlide];
  const progressPercent = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white py-24 sm:py-28 lg:py-36 overflow-hidden"
    >
      <div className="max-w-[1260px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 xl:gap-16 items-start lg:items-end">
          {/* Left Column: Heading, Subtext, Button, Slider Navigation */}
          <div className="lg:col-span-5 flex flex-col justify-between lg:self-stretch">
            {/* Top / Middle content */}
            <div>
              {/* High-Contrast Black Serif Headline */}
              <h2
                ref={headingRef}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[62px] xl:text-[68px] font-serif font-normal leading-[1.05] tracking-[-0.025em] mb-7 sm:mb-8 select-none"
                style={{
                  fontFamily: "var(--font-playfair)",
                  color: "#111111",
                }}
              >
                {slide.titleLines.map((line, idx) => (
                  <span key={idx} className="block">
                    {line}
                  </span>
                ))}
              </h2>

              {/* Subtitle description */}
              <p
                ref={descRef}
                className="text-[12.5px] sm:text-[13.5px] text-neutral-600 leading-[1.65] font-normal tracking-[0.01em] max-w-[320px] mb-8 font-sans"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                {slide.description}
              </p>

              {/* Black rectangular CTA button */}
              <div ref={ctaRef}>
                <Link
                  href="/dining"
                  className="group inline-flex items-center gap-3 bg-[#151515] hover:bg-neutral-800 text-white text-[11px] font-semibold tracking-[0.14em] uppercase px-7 py-3.5 transition-all duration-300 rounded-none shadow-sm"
                >
                  <span>DISCOVER MORE</span>
                  <span className="text-sm font-light transition-transform duration-300 group-hover:translate-x-1">
                    ➔
                  </span>
                </Link>
              </div>
            </div>

            {/* Slider Navigation controls: "1/6", progress line, "Next >" */}
            <div
              ref={sliderNavRef}
              className="mt-12 sm:mt-14 lg:mt-20 flex items-center gap-4 sm:gap-6 select-none leading-none"
            >
              {/* Slide Counter */}
              <span
                className="text-xs sm:text-sm font-medium tracking-wide"
                style={{ color: "#111111" }}
              >
                {currentSlide + 1}/{totalSlides}
              </span>

              {/* Progress Track */}
              <div
                className="relative w-28 sm:w-36 md:w-44 h-[2px] bg-neutral-200 overflow-hidden cursor-pointer"
                onClick={handleNext}
                title="Click for next slide"
              >
                <div
                  ref={progressBarRef}
                  className="absolute left-0 top-0 h-full transition-all duration-500 ease-out"
                  style={{
                    width: `${progressPercent}%`,
                    backgroundColor: "#111111",
                  }}
                />
              </div>

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="text-xs sm:text-sm font-medium text-neutral-600 hover:text-[#111111] transition-colors flex items-center gap-1.5 group cursor-pointer"
                aria-label="Next slide"
              >
                <span>Next</span>
                <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                  &gt;
                </span>
              </button>
            </div>
          </div>

          {/* Right Column: Grand Dining Room Photo */}
          <div className="lg:col-span-7 lg:self-end">
            <div
              ref={imageWrapperRef}
              className="relative w-full aspect-[4/3] overflow-hidden shadow-md group cursor-pointer"
              onClick={handleNext}
              title="Click to view next dining scene"
            >
              <div
                ref={imageInnerRef}
                className="relative w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              >
                <Image
                  src={slide.image}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  priority
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
