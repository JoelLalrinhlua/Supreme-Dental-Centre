import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import ManagingDirector from "@/components/ManagingDirector";
import Services from "@/components/Services";
import Treatments from "@/components/Treatments";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <ManagingDirector />
        <Services />
        <Treatments />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
