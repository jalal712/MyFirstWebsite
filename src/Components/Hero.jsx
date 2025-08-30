import React from "react";
import hero from "../assets/hero.png";
const Hero = () => {
  return (
    <div name="hero" className="relative w-full h-screen">
      <img src={hero} alt="hero" className="w-full h-full object-cover" />

      {/* Overlay (optional for dark effect) */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Text content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-4xl font-bold mb-4">
          We Ensure Quality Over Quantity
        </h1>
        <p className="mb-6">
          Our Curriculum is designed for empowering students.
        </p>
        <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg cursor-pointer font-semibold">
          Explore More
        </button>
      </div>
    </div>
  );
};

export default Hero;
