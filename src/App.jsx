import TopBar from "./components/layout/TopBar";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";

import HeroSection from "./components/sections/HeroSection";
import StatsBanner from "./components/sections/StatsBanner";
import ApproachesSection from "./components/sections/ApproachesSection";
import SustainingSection from "./components/sections/SustainingSection";
import DigiSection from "./components/sections/DigiSection";
import LatestSection from "./components/sections/LatestSection";
import SupportersSection from "./components/sections/SupportersSection";

export default function App() {
  return (
    <div style={{ fontFamily: "DM Sans, sans-serif" }}>
      <TopBar />
      <Navbar />
      <HeroSection />
      <StatsBanner />
      <ApproachesSection />
      <SustainingSection />
      <DigiSection />
      <LatestSection />
      <SupportersSection />
      <Footer />
    </div>
  );
}