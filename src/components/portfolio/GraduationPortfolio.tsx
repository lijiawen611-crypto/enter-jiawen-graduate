import Navigation from "./Navigation";
import ArcTitle from "./ArcTitle";
import HeroCard from "./HeroCard";
import ProjectSection from "./ProjectSection";
import LearningSection from "./LearningSection";
import ThanksSection from "./ThanksSection";
import Footer from "./Footer";

const GraduationPortfolio = () => {
  return (
    <div className="w-full min-h-screen bg-background">
      <Navigation />
      
      {/* Content */}
      <div className="max-w-5xl mx-auto px-4 md:px-6 pt-24 pb-8">
        <ArcTitle />
        <HeroCard />
        <ProjectSection />
        <LearningSection />
        <ThanksSection />
        <Footer />
      </div>
    </div>
  );
};

export default GraduationPortfolio;
