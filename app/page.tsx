import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import MyExperiences from "@/components/MyExperiences";
import NavBar from "@/components/NavBar";
import ProjectsSection from "@/components/ProjectsSection";

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <HeroSection />
        <AboutSection />
        <MyExperiences />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
