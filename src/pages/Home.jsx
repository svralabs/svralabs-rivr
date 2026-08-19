import HeroSection from "../components/HeroSection";
import StatisticsBar from "../components/StatisticsBar";
import SmartVaultsSection from "../components/SmartVaultsSection";
import HowItWorks from "../components/HowItWorks";
import LiveVaultsTable from "../components/LiveVaultsTable";
import CTABanner from "../components/CTABanner";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <StatisticsBar />
      <SmartVaultsSection />
      <HowItWorks />
      <LiveVaultsTable />
      <CTABanner />
      <Footer />
    </main>
  );
}
