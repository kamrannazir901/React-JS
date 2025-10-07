import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import Faqs from "./components/Faqs";

const App = () => {
  return (
    <div className="pt-15">
      <Navbar />
      <Hero />
      <Programs />
      <Faqs />
    </div>
  );
};

export default App;
