import SpaceBackground from "../components/SpaceBackground";
import IntroScene from "../components/IntroScene";
import Spaceship from "../components/Spaceship";
import Navbar from "../components/Navbar";
import ControlCluster from "../components/ControlCluster";
import Hero from "../components/Hero";
import About from "../components/About";
import Skills from "../components/Skills";
import Journey from "../components/Journey";
import Projects from "../components/Projects";
import GitHubMissionControl from "../components/GitHubMissionControl";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => (
  <div className="grain min-h-screen overflow-x-hidden" style={{ color: "var(--text)" }}>
    <IntroScene />
    <SpaceBackground />
    <Spaceship />
    <Navbar />
    <ControlCluster />
    <Hero />
    <About />
    <Skills />
    <Journey />
    <Projects />
    <GitHubMissionControl />
    <Contact />
    <Footer />
  </div>
);

export default Home;
