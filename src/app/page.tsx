import Nav from "@/components/sections/Nav";
import Hero from "@/components/sections/Hero";
import LatestBuildSection from "@/components/sections/LatestBuildSection";
import BuildingSection from "@/components/sections/BuildingSection";
import LearnSection from "@/components/sections/LearnSection";
import BuildLogSection from "@/components/sections/BuildLogSection";
import AboutSection from "@/components/sections/AboutSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LatestBuildSection />
        <BuildingSection />
        <LearnSection />
        <BuildLogSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
