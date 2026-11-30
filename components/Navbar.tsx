"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Room Detail", href: "/room-detail" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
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
      {/* Logo */}
      <div ref={logoRef} className="flex items-center gap-2 flex-shrink-0">
        {/* House Icon SVG */}
        <svg
          width="38"
          height="38"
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
          <rect x="16" y="14" width="6" height="5" rx="1" fill="#1c3a2a" />
        </svg>
        <div className="flex flex-col leading-none">
          <span
            className="text-white font-bold text-lg tracking-widest uppercase"
            style={{ fontFamily: "var(--font-geist-sans)", letterSpacing: "0.15em" }}
          >
            STAYLY
          </span>
          <span className="text-white/60 text-[9px] tracking-wide">
            Your Home for Every Stay
          </span>
        </div>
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
              className={`text-white text-sm font-medium tracking-wide transition-opacity hover:opacity-100 ${
                link.label === "Home"
                  ? "opacity-100 border-b-2 border-white pb-0.5"
                  : "opacity-70"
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
