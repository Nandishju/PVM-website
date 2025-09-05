import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Products from "../components/Products";
import Quality from "../components/Quality";
import GlobalReach from "../components/GlobalReach";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import StaticSection from "../components/StatsSection";
import WhyChoose from "../components/WhyChoose";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      {/* <About /> */}
      <Products />
      <StaticSection />
      <WhyChoose />
      <Quality />
      {/* <GlobalReach /> */}
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
