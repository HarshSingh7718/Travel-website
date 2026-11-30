"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BoutiqueHotel {
  id: string;
  badge: string;
  price: string;
  title: string;
  location: string;
  beds: string;
  cancellation: string;
  rating: number;
  reviews: number;
  image: string;
}

const BOUTIQUE_HOTELS: BoutiqueHotel[] = [
  {
    id: "grand-house",
    badge: "BREAKFAST INCLUDED",
    price: "₹12,500/ night",
    title: "The Grand House",
    location: "Istanbul, Türkiye",
    beds: "8 Beds",
    cancellation: "Free cancellation",
    rating: 4.8,
    reviews: 326,
    image: "/images/hotel-grand-house.jpg",
  },
  {
    id: "villa-alandalus",
    badge: "PRIVATE POOL & SPA",
    price: "₹24,800/ night",
    title: "Villa Al-Andalus",
    location: "Dubai, UAE",
    beds: "8 Beds",
    cancellation: "Free cancellation",
    rating: 4.9,
    reviews: 412,
    image: "/images/hotel-villa-alandalus.jpg",
  },
  {
    id: "marais-pantheon",
    badge: "HISTORIC COURTYARD",
    price: "₹18,200/ night",
    title: "Hôtel Marais Panthéon",
    location: "Paris, France",
    beds: "8 Beds",
    cancellation: "Free cancellation",
    rating: 4.9,
    reviews: 280,
    image: "/images/hotel-marais-pantheon.jpg",
  },
];

export default function AlternativeSanctuariesSection() {
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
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
              className="text-[10px] sm:text-[10.5px] font-semibold tracking-[0.14em] uppercase px-4 py-1.5 rounded-full select-none"
              style={{
                backgroundColor: "#b6a788",
                color: "#161616",
              }}
            >
              ALTERNATIVE SANCTUARIES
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

        {/* 3 Boutique Hotel Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 items-stretch"
        >
          {BOUTIQUE_HOTELS.map((hotel) => (
            <div
              key={hotel.id}
              className="hotel-card bg-white rounded-[22px] sm:rounded-[26px] p-3.5 sm:p-4 flex flex-col justify-between shadow-[0_4px_24px_rgba(0,0,0,0.03)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] transition-all duration-500 group"
            >
              {/* Image Container with Badges */}
              <div className="relative w-full aspect-[292/218] rounded-[18px] sm:rounded-[22px] overflow-hidden bg-neutral-100 mb-4 select-none">
                <Image
                  src={hotel.image}
                  alt={hotel.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  priority
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Top Left Feature Badge */}
                <div className="absolute top-3.5 left-3.5 z-10">
                  <span className="text-[9.5px] sm:text-[10px] font-semibold tracking-[0.08em] uppercase px-3 py-1 rounded-full bg-[#f5ede3]/90 text-[#1a1a1a] backdrop-blur-md shadow-sm">
                    {hotel.badge}
                  </span>
                </div>

                {/* Top Right Heart Wishlist Button */}
                <button
                  onClick={(e) => toggleFavorite(hotel.id, e)}
                  className="absolute top-3.5 right-3.5 z-10 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#f5ede3]/80 backdrop-blur-md flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm cursor-pointer"
                  aria-label="Save to wishlist"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill={favorites[hotel.id] ? "#e53e3e" : "none"}
                    stroke={favorites[hotel.id] ? "#e53e3e" : "#8c7456"}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>

                {/* Bottom Left Price Pill */}
                <div className="absolute bottom-3.5 left-3.5 z-10">
                  <span className="text-[11px] sm:text-xs font-medium px-3.5 py-1 rounded-full bg-[#c49c57] text-white shadow-sm">
                    {hotel.price}
                  </span>
                </div>
              </div>

              {/* Card Body Content */}
              <div className="px-1.5 pb-1 flex flex-col flex-1 justify-between">
                <div>
                  {/* Title & Arrow Button */}
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <h3
                      className="text-lg sm:text-[19px] font-serif font-normal text-[#141414] leading-snug group-hover:text-[#c49c57] transition-colors"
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

                  {/* Location with Pin Icon */}
                  <div className="flex items-center gap-1.5 mb-4 text-[#736f69]">
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#c49c57"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                      <circle cx="12" cy="9" r="2.5" />
                    </svg>
                    <span
                      className="text-[12px] sm:text-[12.5px] font-sans"
                      style={{ fontFamily: "var(--font-geist-sans)" }}
                    >
                      {hotel.location}
                    </span>
                  </div>
                </div>

                {/* Footer Metadata: Beds · Free cancellation · Rating */}
                <div
                  className="flex items-center gap-2 sm:gap-2.5 text-[11px] sm:text-[11.5px] text-[#736f69] border-t border-neutral-100 pt-3 font-sans"
                  style={{ fontFamily: "var(--font-geist-sans)" }}
                >
                  <span>{hotel.beds}</span>
                  <span className="text-neutral-300">•</span>
                  <span>{hotel.cancellation}</span>
                  <span className="text-neutral-300">•</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[#f5a623] text-xs">★</span>
                    <span className="font-medium text-[#161616]">
                      {hotel.rating}
                    </span>
                    <span className="text-[#8c8882]">({hotel.reviews})</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
