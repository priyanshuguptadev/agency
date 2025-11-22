import * as React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import TeamTicker from "./components/TeamTicker";
import ServicesBento from "./components/ServicesBento";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";

const App: React.FC = () => {
  return (
    <div className="bg-black text-white min-h-screen selection:bg-white selection:text-black">
      <Header />
      <main>
        <Hero />
        <TeamTicker />
        <ServicesBento />
        <Pricing />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
};

export default App;
