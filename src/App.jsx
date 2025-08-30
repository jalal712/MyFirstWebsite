import { useState } from "react";
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import "./App.css";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Programs from "./Components/Programs";
import Title from "./Components/Title";
import About from "./Components/About";
import Campus from "./Components/Campus";
import Testimonials from "./Components/Testimonials";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
 

  return (
    <>
      <Navbar />
      <Hero />
      <Title program="Our Popular Programs" />
      <Programs />
      <Title program="About Us" />
      <About />
      <Title program="Campus Photos" option="Our gallery" />
      <Campus />
      <Title program="What Students Says" option="Testimonials" />
      <Testimonials />
      <Title  program="Contact Us" option="Get in Touch"/>
      <Contact/>
      <Footer />
    </>
  );
}

export default App;
