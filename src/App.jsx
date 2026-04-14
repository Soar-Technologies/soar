import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import CoreServices from "./components/CoreServices";
import KeyFeatures from "./components/KeyFeatures";
import Showcase from "./components/Showcase";
import Process from "./components/Process";
import QuickSteps from "./components/QuickSteps";
import FeaturedCaseStudy from "./components/FeaturedCaseStudy";
import FAQ from "./components/FAQ";
import FooterCTA from "./components/FooterCTA";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="divider" />
        <CoreServices />
        <div className="divider" />
        <Showcase />
        <div className="divider" />
        <KeyFeatures />
        <div className="divider" />
        <Process />
        <div className="divider" />
        <QuickSteps />
        <div className="divider" />
        <FeaturedCaseStudy />
        <div className="divider" />
        <FAQ />
      </main>
      <FooterCTA />
    </>
  );
}

export default App;
