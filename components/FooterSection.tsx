"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const brandColRef = useRef<HTMLDivElement>(null);
  const linksColRef = useRef<HTMLDivElement>(null);
  const bottomBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        brandColRef.current,
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out" }
      )
        .fromTo(
          linksColRef.current?.children ?? [],
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
          },
          "-=0.6"
        )
        .fromTo(
          bottomBarRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.8, ease: "power2.out" },
          "-=0.4"
        );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative w-full text-white overflow-hidden pt-20 sm:pt-24 lg:pt-28 pb-8"
      style={{ backgroundColor: "#173d37" }}
    >
      <div className="max-w-[1240px] mx-auto px-6 sm:px-8 lg:px-12">
        {/* Main Content Grid: Brand Column + 3 Link Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 items-start pb-16 sm:pb-20">
          {/* Brand & Mission (Left Side) */}
          <div
            ref={brandColRef}
            className="md:col-span-6 lg:col-span-5 flex flex-col items-start"
          >
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6 select-none">
              <svg
                width="42"
                height="42"
                viewBox="0 0 38 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="flex-shrink-0"
              >
                <rect width="38" height="38" rx="6" fill="#2a7a5a" opacity="0.3" />
                <path
                  d="M19 8L7 18H10V30H16V23H22V30H28V18H31L19 8Z"
                  fill="#ffffff"
                  stroke="#ffffff"
                  strokeWidth="0.5"
                />
                <rect x="16" y="14" width="6" height="5" rx="1" fill="#173d37" />
              </svg>
              <div className="flex flex-col leading-none">
                <span
                  className="text-white font-bold text-lg sm:text-xl tracking-widest uppercase"
                  style={{
                    fontFamily: "var(--font-geist-sans)",
                    letterSpacing: "0.15em",
                  }}
                >
                  STAYLY
                </span>
                <span className="text-white/60 text-[9.5px] tracking-wide mt-0.5">
                  Your Home for Every Stay
                </span>
              </div>
            </div>

            {/* Mission Copy */}
            <p
              className="text-xs sm:text-[13px] text-[#b8c5be] leading-relaxed max-w-[340px] mb-8 font-normal"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              A curated sanctuary of exceptional architectural estates, boutique
              sanctuaries, and historic retreats.
            </p>

            {/* Follow Us & Social Icons */}
            <div className="flex flex-col items-start">
              <span
                className="text-white text-xs sm:text-[13px] font-medium mb-4 select-none"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                Follow Us
              </span>

              <div className="flex items-center gap-4 sm:gap-5">
                {/* Facebook */}
                <Link
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ba29a] hover:text-white transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </Link>

                {/* Twitter / Bird Icon inside light-cream circular badge */}
                <Link
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-[#e2f0ee] text-[#173d37] hover:bg-white flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105"
                  aria-label="Twitter"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z" />
                  </svg>
                </Link>

                {/* YouTube */}
                <Link
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ba29a] hover:text-white transition-colors duration-200"
                  aria-label="YouTube"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33zM9.75 15.02V8.5l5.75 3.26-5.75 3.26z" />
                  </svg>
                </Link>

                {/* LinkedIn */}
                <Link
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ba29a] hover:text-white transition-colors duration-200"
                  aria-label="LinkedIn"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </Link>

                {/* Instagram */}
                <Link
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8ba29a] hover:text-white transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation Links (Right Side: 3 Columns) */}
          <div
            ref={linksColRef}
            className="md:col-span-6 lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10"
          >
            {/* Column 1: EXPLORE */}
            <div>
              <h4
                className="text-white text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase mb-5 select-none"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                EXPLORE
              </h4>
              <ul className="space-y-3.5 list-none p-0 m-0">
                {["Stays", "Destinations", "Experiences", "Blog"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-[#b8c5be] hover:text-white text-xs sm:text-[13.5px] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-geist-sans)" }}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 2: COMPANY */}
            <div>
              <h4
                className="text-white text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase mb-5 select-none"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                COMPANY
              </h4>
              <ul className="space-y-3.5 list-none p-0 m-0">
                {["About", "Contact", "Careers"].map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="text-[#b8c5be] hover:text-white text-xs sm:text-[13.5px] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-geist-sans)" }}
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: SUPPORT */}
            <div className="col-span-2 sm:col-span-1">
              <h4
                className="text-white text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase mb-5 select-none"
                style={{ fontFamily: "var(--font-geist-sans)" }}
              >
                SUPPORT
              </h4>
              <ul className="space-y-3.5 list-none p-0 m-0">
                {[
                  { name: "Help Center", href: "/help" },
                  { name: "Booking Help", href: "/booking-help" },
                  { name: "Cancellation", href: "/cancellation" },
                  { name: "Terms & Privacy", href: "/terms" },
                ].map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="text-[#b8c5be] hover:text-white text-xs sm:text-[13.5px] transition-colors duration-200"
                      style={{ fontFamily: "var(--font-geist-sans)" }}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar Divider Line */}
        <div className="w-full border-t border-[#8ba29a]/30" />

        {/* Bottom Bar: Copyright & Legal Links */}
        <div
          ref={bottomBarRef}
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-[#8ba29a]"
          style={{ fontFamily: "var(--font-geist-sans)" }}
        >
          <p>© 2025 Stayly Inc. All rights reserved.</p>

          <div className="flex items-center gap-6 sm:gap-8">
            {[
              { name: "About", href: "/about" },
              { name: "FAQ", href: "/faq" },
              { name: "Privacy Policy", href: "/privacy" },
              { name: "Sitemap", href: "/sitemap" },
            ].map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="hover:text-white transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
