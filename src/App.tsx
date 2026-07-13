import { useState, useEffect } from "react";
import "./App.css";
import { useLenis } from "./hooks/useLenis";
import Cursor from "./components/Cursor/Cursor";
import Loader from "./components/Loader/Loader";
import Background from "./components/Background/Background";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import LiveAnalytics from "./components/LiveAnalytics/LiveAnalytics";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Tools from "./components/Tools/Tools";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import CaseStudies from "./components/CaseStudies/CaseStudies";
import Dashboard from "./components/Dashboard/Dashboard";
import Certificates from "./components/Certificates/Certificates";
import Achievements from "./components/Achievements/Achievements";
import Education from "./components/Education/Education";
import Blog from "./components/Blog/Blog";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  // Lock scroll while the loader is visible
  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  return (
    <>
      <Cursor />
      <Loader onComplete={() => setLoading(false)} />
      <Background />
      <Navbar />
      <main className="app-main">
        <Hero />
        <LiveAnalytics />
        <About />
        <Skills />
        <Tools />
        <Experience />
        <Projects />
        <CaseStudies />
        <Dashboard />
        <Certificates />
        <Achievements />
        <Education />
        <Blog />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
