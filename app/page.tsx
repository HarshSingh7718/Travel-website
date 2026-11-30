import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import EscapeSection from "@/components/EscapeSection";
import SuitesSection from "@/components/SuitesSection";
import DiningSection from "@/components/DiningSection";
import StaySection from "@/components/StaySection";
import TestimonialsSection from "@/components/TestimonialsSection";

export default function Home() {
  return (
    <LenisProvider>
      <main className="flex flex-col min-h-screen bg-white">
        <Navbar />
        <HeroSection />
        <SearchBar />
        <EscapeSection />
        <SuitesSection />
        <DiningSection />
        <StaySection />
        <TestimonialsSection />

        {/* Elegant Footer */}
        <footer className="bg-[#172a26] text-[#c7d2c9] py-16 px-6 text-center border-t border-white/5">
          <p className="text-xs tracking-widest uppercase opacity-60">
            Stayly Luxury Hospitality &copy; 2026 • All Rights Reserved
          </p>
        </footer>
      </main>
    </LenisProvider>
  );
}
