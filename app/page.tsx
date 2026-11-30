import LenisProvider from "@/components/LenisProvider";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SearchBar from "@/components/SearchBar";
import EscapeSection from "@/components/EscapeSection";
import SuitesSection from "@/components/SuitesSection";
import DiningSection from "@/components/DiningSection";
import StaySection from "@/components/StaySection";
import TestimonialsSection from "@/components/TestimonialsSection";
import HotelDetailsSection from "@/components/HotelDetailsSection";
import AlternativeSanctuariesSection from "@/components/AlternativeSanctuariesSection";
import LocationsSection from "@/components/LocationsSection";
import FooterSection from "@/components/FooterSection";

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
        <HotelDetailsSection />
        <AlternativeSanctuariesSection />
        <LocationsSection />
        <FooterSection />
      </main>
    </LenisProvider>
  );
}
