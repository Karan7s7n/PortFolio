import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/Footer";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { EdSection } from "@/components/sections/EdSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <EdSection />
        <ProjectsSection />
        <ContactSection />
        
      </main>
      <Footer />
    </div>
  );
};

export default Index;
