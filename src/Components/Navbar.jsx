import React from "react";
import hero from "../assets/hero.png";
import logo from "../assets/logo.jpg";
import { Link } from "react-scroll";
const Navbar = () => {
  return (
    <div className="flex  justify-center gap-40 items-center  bg-gradient-to-r from-gray-300 to-white top-0 left-0 right-0 z-10 ">
      <img
        src={logo}
        alt="logo"
        className="w-15 h-15 ml-4 mt-2 mb-1 rounded-full cursor-pointer"
      />
      <ul className="flex space-x-4 text-lg font-semibold cursor-pointer pl-4 pr-4 ">
        <li className=" hover:text-green-500 cursor-pointer">  <Link to="hero" offset={0} smooth={true} duration = {500}> Home</Link> </li>
        <li className=" hover:text-green-500 cursor-pointer"> <Link to="program" offset={-100} smooth={true} duration={500}> Program</Link>   </li>
        <li className=" hover:text-green-500 cursor-pointer"> <Link to="about" offset={-100} smooth={true} duration={500}> About Us </Link> </li>
        <li className=" hover:text-green-500 cursor-pointer"> <Link to="campus" offset={-190} smooth={true} duration={500}>Campus</Link> </li>


        <li className=" hover:text-green-500 cursor-pointer">
          {" "}
          <Link to="testimonials" offset={-200} smooth={true} duration={500}>
            {" "}
            Testimonials
          </Link>
        </li>
      </ul>
      <Link to="contact" offset={-199} smooth={true} duration={500} className=" bg-gray-400 flex items-center    h-10  rounded-2xl font-semibold hover:text-green-300 cursor-pointer p-1">
      
        Contact Us
      </Link>
      
    </div>
  );
};

export default Navbar;
