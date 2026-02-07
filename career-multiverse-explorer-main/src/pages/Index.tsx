import { StarField } from "@/components/StarField";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CareerTimeline } from "@/components/CareerTimeline";
import { Dashboard } from "@/components/Dashboard";
import { ProfileBuilder } from "@/components/ProfileBuilder";
import { Features } from "@/components/Features";
import { Footer } from "@/components/Footer";

const Index = () => {
  const handleExplore = () => {
    const dashboardElement = document.getElementById("dashboard");
    if (dashboardElement) {
      dashboardElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Animated star field background */}
      <StarField />

      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection onExplore={handleExplore} />

      {/* Career Timeline Visualization */}
      <div id="timeline">
        <CareerTimeline />
      </div>

      {/* Dashboard */}
      <Dashboard />

      {/* Profile Builder */}
      <div id="profile">
        <ProfileBuilder />
      </div>

      {/* Features */}
      <div id="features">
        <Features />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Index;
