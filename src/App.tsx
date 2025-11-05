import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { Portfolio } from "./components/Portfolio";
import { Team } from "./components/Team";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Stats } from "./components/Stats";
import { TechStack } from "./components/TechStack";
import { Process } from "./components/Process";
import { ParticleBackground } from "./components/ParticleBackground";

export default function App() {
  return (
    <div className="min-h-screen bg-white overflow-hidden">
      <ParticleBackground />
      <Header />
      <Hero />
      <Stats />
      <Services />
      <About />
      <TechStack />
      <Process />
      <Portfolio />
      <Team />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
