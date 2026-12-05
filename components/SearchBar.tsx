"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, Calendar, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function SearchBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        barRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: barRef.current,
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );
    }, barRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={barRef} className="relative z-20 bg-white shadow-xl mx-0">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-stretch">
        {/* Where are you going */}
        <div className="flex flex-1 flex-col justify-center px-6 py-5 border-b sm:border-b-0 sm:border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors group">
          <div className="flex items-center gap-2 mb-1">
            <Search className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
              Where Are You Going?
            </span>
          </div>
          <span className="text-gray-400 text-sm pl-5">Search destinations…</span>
        </div>

        {/* Check-in */}
        <div className="flex flex-1 flex-col justify-center px-6 py-5 border-b sm:border-b-0 sm:border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
              Check-In
            </span>
          </div>
          <span className="text-gray-400 text-sm pl-5">Add date</span>
        </div>

        {/* Check-out */}
        <div className="flex flex-1 flex-col justify-center px-6 py-5 border-b sm:border-b-0 sm:border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
              Check-Out
            </span>
          </div>
          <span className="text-gray-400 text-sm pl-5">Add date</span>
        </div>

        {/* Guests */}
        <div className="flex flex-1 flex-col justify-center px-6 py-5 border-b sm:border-b-0 sm:border-r border-gray-200 cursor-pointer hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-2 mb-1">
            <Users className="w-3.5 h-3.5 text-gray-400" />
            <span className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">
              Guests
            </span>
          </div>
          <span className="text-gray-400 text-sm pl-5">Add guests</span>
        </div>

        {/* Search Button */}
        <button
          className="flex items-center justify-center px-8 py-5 text-white text-sm font-bold tracking-widest uppercase transition-opacity hover:opacity-90 flex-shrink-0"
          style={{ backgroundColor: "#001f4c" }}
        >
          <Search className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
