import HeroSection from "@/components/HeroSection";
import FeatureSection from "@/components/FeatureSection";
import AppDownload from "@/components/AppDownload";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050505] text-white">
      <HeroSection />
      <FeatureSection />
      <AppDownload />

      {/* Footer Simple */}
      <footer className="border-t border-white/10 bg-black py-8 text-center text-sm text-gray-500">
        <p>&copy; 2026 AMC Rent-a-car. All rights reserved.</p>
        <p>Certified Dealers Only.</p>
      </footer>
    </main>
  );
}
