import Header from "@/components/site/Header";
import Hero from "@/components/site/Hero";
import Services from "@/components/site/Services";
import Work from "@/components/site/Work";
import Process from "@/components/site/Process";
import About from "@/components/site/About";
import Testimonials from "@/components/site/Testimonials";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import Chatbot from "@/components/site/Chatbot";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "ZonzocTech — AI-Powered Web Development Agency for UK & USA";
    const meta = document.querySelector('meta[name="description"]') || document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute(
      "content",
      "ZonzocTech builds high-converting websites, ranks businesses on Google, and automates work with AI for clients across the UK & USA."
    );
    if (!meta.parentNode) document.head.appendChild(meta);
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <Work />
      <Process />
      <About />
      <Testimonials />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
};

export default Index;
