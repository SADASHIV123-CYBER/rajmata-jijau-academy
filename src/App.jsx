import AnnouncementBar from "./components/AnnouncementBar";
import Contact from "./components/Contact";
import Courses from "./components/Courses";
import DigitalClassroom from "./components/DigitalClassroom";
import DirectorMessage from "./components/DirectorMessage";
import Faq from "./components/Faq";
import Features from "./components/Features";
import FloatingActions from "./components/FloatingActions";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import Hero from "./components/Hero";
import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Results from "./components/Results";
import Testimonials from "./components/Testimonials";

export default function App() {
  return (
    <>
      <Loader />
      <AnnouncementBar />
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Courses />
        <Results />
        <DigitalClassroom />
        <DirectorMessage />
        <Gallery />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
