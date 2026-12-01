"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });

      tl.fromTo(
        navRef.current,
        { y: -80, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(
          logoRef.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
          "-=0.4"
        )
        .fromTo(
          linksRef.current?.querySelectorAll("li") ?? [],
          { y: -20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.07,
            ease: "power2.out",
          },
          "-=0.3"
        )
        .fromTo(
          actionsRef.current?.children ?? [],
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power2.out" },
          "-=0.4"
        );
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-10 h-[60px]"
      style={{ backgroundColor: "#1c3a2a" }}
    >
      {/* Brand Logo & Name */}
      <div ref={logoRef} className="flex items-center flex-shrink-0">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden flex-shrink-0 transition-transform duration-300 group-hover:scale-105 shadow-sm">
            <Image
              src="/images/nav-logo.png"
              alt="AB's Abode Logo"
              fill
              priority
              className="object-contain"
              sizes="40px"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="text-white font-serif font-medium text-base sm:text-lg tracking-wide group-hover:text-[#c9a84c] transition-colors"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              AB&apos;s Abode
            </span>
            <span
              className="text-[#c9a84c] text-[8.5px] sm:text-[9px] font-semibold tracking-[0.18em] uppercase mt-0.5"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              A Boutique Hotel
            </span>
          </div>
        </Link>
      </div>

      {/* Nav Links */}
      <ul
        ref={linksRef}
        className="hidden md:flex items-center gap-6 lg:gap-8 list-none m-0 p-0"
      >
        {NAV_LINKS.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className={`text-white text-sm font-medium tracking-wide transition-all hover:opacity-100 ${
                link.label === "Home"
                  ? "opacity-100 border-b-2 border-[#c9a84c] pb-0.5"
                  : "opacity-70 hover:text-[#c9a84c]"
              }`}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div ref={actionsRef} className="flex items-center gap-4">
        <Link
          href="/login"
          className="text-white text-sm font-medium opacity-80 hover:opacity-100 transition-opacity hidden sm:block"
        >
          Log in
        </Link>
        <Link
          href="/book"
          className="inline-flex items-center justify-center px-4 h-8 text-xs font-semibold tracking-wide rounded-sm border transition-colors"
          style={{ color: "#c9a84c", borderColor: "#c9a84c" }}
        >
          Book a Stay
        </Link>
      </div>
    </nav>
  );
}
