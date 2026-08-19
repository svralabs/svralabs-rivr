import Hero from './components/Hero';
import StatisticsBar from './components/StatisticsBar';
import SmartVaultsSection from './components/SmartVaultsSection';
import HowItWorks from './components/HowItWorks';
import LiveVaultsTable from './components/LiveVaultsTable';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <main className="min-h-screen">
        <div className="w-full h-screen flex items-center justify-center p-3 md:p-5">
          <Hero />
        </div>
        <StatisticsBar />
        <SmartVaultsSection />
        <HowItWorks />
        <LiveVaultsTable />
        <CTABanner />
        <Footer />
      </main>
    </div>
  );
}

export default App;