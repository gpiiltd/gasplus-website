import Hero from "./Herosection/Hero";
import Services from "./Services";
import WhyChooseUs from "./WhyChooseUs";
import { ProjectsSection } from "./Projects";

const Landing = () => {
  return (
    <div className="pt-[60px]">
      <Hero />
      <WhyChooseUs />
      <ProjectsSection />
        <Services />

    </div>
  );
};

export default Landing;
