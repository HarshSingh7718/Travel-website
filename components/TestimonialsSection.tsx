"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  location: string;
  avatar: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      "“Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur”",
    author: "David & Clara",
    location: "Zurich, Switzerland",
    avatar: "/images/reviewer-david.jpg",
  },
  {
    id: 2,
    quote:
      "“An extraordinary sanctuary in the heart of Riyadh. The bespoke concierge curated private access to the heritage sites, while the penthouse suite provided panoramic skyline views that exceeded every expectation. Flawless hospitality throughout our seven-day retreat.”",
    author: "Elena & Marcus",
    location: "Milan, Italy",
    avatar: "/images/reviewer-david.jpg",
  },
  {
    id: 3,
    quote:
      "“From the crystal chandelier banquet hall to the serene palm garden pavilions, every detail reflects timeless luxury. The transparent pricing and immaculate service made our stay truly unforgettable.”",
    author: "Sophia & Julian",
    location: "London, United Kingdom",
    avatar: "/images/reviewer-david.jpg",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const quoteMarkRef = useRef<HTMLDivElement>(null);
  const quoteBodyRef = useRef<HTMLDivElement>(null);
  const authorBoxRef = useRef<HTMLDivElement>(null);

  // Initial entrance animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left Column entrance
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

      // Right Column quote mark & card
      const rightElements = [
        quoteMarkRef.current,
        quoteBodyRef.current,
        authorBoxRef.current,
      ];
      gsap.fromTo(
        rightElements,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: quoteMarkRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const changeSlide = (direction: "prev" | "next") => {
    const nextIdx =
      direction === "next"
        ? (currentIndex + 1) % TESTIMONIALS.length
        : (currentIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;

    if (quoteBodyRef.current && authorBoxRef.current) {
      gsap.to([quoteBodyRef.current, authorBoxRef.current], {
        opacity: 0,
        y: direction === "next" ? -12 : 12,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => {
          setCurrentIndex(nextIdx);
          gsap.fromTo(
            [quoteBodyRef.current, authorBoxRef.current],
            { opacity: 0, y: direction === "next" ? 12 : -12 },
            { opacity: 1, y: 0, duration: 0.45, ease: "power3.out" }
          );
        },
      });
    } else {
      setCurrentIndex(nextIdx);
    }
  };

  const testimonial = TESTIMONIALS[currentIndex];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative w-full py-24 sm:py-28 lg:py-36 overflow-hidden"
      style={{ backgroundColor: "#f7f6f1" }}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Heading, Subtitle, Avatars Social Proof */}
          <div ref={leftColRef} className="lg:col-span-4 xl:col-span-5">
            <h2
              className="text-3xl sm:text-4xl md:text-[42px] lg:text-[46px] font-serif font-normal text-[#161616] tracking-[-0.015em] leading-[1.12] mb-5 select-none"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Loved By Travelers
            </h2>

            <p
              className="text-[12.5px] sm:text-[13px] text-[#63605c] leading-[1.65] font-sans max-w-[340px] mb-8 font-normal"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua
            </p>

            {/* Social Proof Avatars Stack */}
            <div className="flex items-center">
              <div className="relative h-[42px] w-[186px]">
                <Image
                  src="/images/avatars-strip.png"
                  alt="Over 24,000 happy verified travelers"
                  fill
                  sizes="186px"
                  className="object-contain object-left"
                  priority
                />
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Testimonial Slider with Prev/Next Controls */}
          <div className="lg:col-span-8 xl:col-span-7 relative flex items-center gap-3 sm:gap-6">
            {/* Prev Arrow Button (Left) */}
            <button
              onClick={() => changeSlide("prev")}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#ded6c9] bg-white/70 hover:bg-white text-[#c0a26c] flex items-center justify-center flex-shrink-0 transition-all duration-200 shadow-sm hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Previous testimonial"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c0a26c"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            {/* Testimonial Content Container */}
            <div className="flex-1 px-2 sm:px-4">
              {/* Gold Stylized Double Quotation Marks */}
              <div ref={quoteMarkRef} className="mb-4">
                <svg
                  width="42"
                  height="34"
                  viewBox="0 0 42 34"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-[#c0a26c]"
                >
                  <path
                    d="M11.6 33.2C4.4 33.2 0 28.2 0 20.8C0 11.2 7.8 2.6 17.6 0L19.4 3.8C12.8 5.8 8.6 11.4 7.6 16.4C8.8 15.6 10.4 15.2 12.2 15.2C17.2 15.2 20.8 19 20.8 24.2C20.8 29.6 16.8 33.2 11.6 33.2ZM32.8 33.2C25.6 33.2 21.2 28.2 21.2 20.8C21.2 11.2 29 2.6 38.8 0L40.6 3.8C34 5.8 29.8 11.4 28.8 16.4C30 15.6 31.6 15.2 33.4 15.2C38.4 15.2 42 19 42 24.2C42 29.6 38 33.2 32.8 33.2Z"
                    fill="#c0a26c"
                  />
                </svg>
              </div>

              {/* Quote Text */}
              <div ref={quoteBodyRef}>
                <p
                  className="text-[12.5px] sm:text-[13.5px] text-[#55504a] leading-[1.75] font-sans font-normal mb-7 select-none"
                  style={{ fontFamily: "var(--font-geist-sans)" }}
                >
                  {testimonial.quote}
                </p>
              </div>

              {/* Author Info */}
              <div
                ref={authorBoxRef}
                className="flex items-center gap-4 select-none"
              >
                <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-[#ded6c9] bg-neutral-200 flex-shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.author}
                    fill
                    sizes="48px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="flex flex-col">
                  <span
                    className="text-base sm:text-[17px] font-serif font-normal text-[#1a1a1a] leading-tight"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    {testimonial.author}
                  </span>
                  <span
                    className="text-[11.5px] text-[#7e7973] font-sans font-normal mt-0.5"
                    style={{ fontFamily: "var(--font-geist-sans)" }}
                  >
                    {testimonial.location}
                  </span>
                </div>
              </div>
            </div>

            {/* Next Arrow Button (Right) */}
            <button
              onClick={() => changeSlide("next")}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#827d76] hover:bg-[#6e6861] text-[#f7f6f1] flex items-center justify-center flex-shrink-0 transition-all duration-200 shadow-md hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Next testimonial"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c0a26c"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
