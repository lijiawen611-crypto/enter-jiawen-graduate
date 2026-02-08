import HeroCard from "./HeroCard";
import AboutSection from "./AboutSection";
import ProjectSection from "./ProjectSection";
import LearningSection from "./LearningSection";
import ThanksSection from "./ThanksSection";
import Footer from "./Footer";

const GraduationPortfolio = () => {
  return (
    <div className="w-full min-h-screen relative">
      {/* Background with gradient */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          background: 'linear-gradient(135deg, hsl(var(--background)) 0%, hsl(var(--muted)) 100%)',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <HeroCard />
        <AboutSection />
        <ProjectSection />
        <LearningSection />
        <ThanksSection />
        <Footer />
      </div>
    </div>
  );
};

export default GraduationPortfolio;
