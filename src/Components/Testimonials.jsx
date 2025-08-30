import React, { useRef, useState } from "react";
import nextIcon from "../assets/next-icon.png";
import backIcon from "../assets/back-icon.png";
import user1 from "../assets/user-1.png";
import user2 from "../assets/user-2.png";
import user3 from "../assets/user-3.png";
import user4 from "../assets/user-4.png";

const Testimonials = () => {
  const slide = useRef(null);
  const [index, setIndex] = useState(0);

  // card width + margins (w-[400px] + ml-12 (48px) + mr-10 (40px) ≈ 488)
  const cardWidth = 488;
  const totalCards = 4;
  const visibleCards = 2;
  const maxIndex = totalCards - visibleCards; // 2

  const SlideForward = () => {
    if (index < maxIndex) {
      const newIndex = index + 1;
      setIndex(newIndex);
      if (slide.current) {
        slide.current.style.transform = `translateX(-${newIndex * cardWidth}px)`;
      }
    }
  };

  const SlideBackward = () => {
    if (index > 0) {
      const newIndex = index - 1;
      setIndex(newIndex);
      if (slide.current) {
        slide.current.style.transform = `translateX(-${newIndex * cardWidth}px)`;
      }
    }
  };

   
  return (
    <div name="testimonials" className="relative mt-12 mb-12 p-12 bg-gradient-to-r from-gray-300 to-white rounded-3xl shadow-lg shadow-gray-400/50 w-[1000px] mx-auto overflow-hidden select-none">
      {/* Left Arrow — fixed feel, always visible */}
      
      <button
        onClick={SlideBackward}
        disabled={index === 0}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-green-400  px-4 py-4 rounded-full mt-35 cursor-pointer "
      >
        <img src={backIcon} alt="Back" className="w-7 h-7" />
      </button>

      {/* Slider */}
      <div
        ref={slide}
        className="flex transition-transform duration-500 ease-in-out will-change-transform"
        style={{ transform: "translateX(0px)" }}
      >
        {/* Card 1 */}
        <div className="ml-12 border-2 border-green-400 p-6 rounded-2xl bg-white  shadow-gray-400/50 text-center mr-10 flex-shrink-0 w-[400px] h-[350px] cursor-pointer hover:scale-105 transition-transform duration-400 shadow-lg">
          <img
            src={user1}
            alt="User 1"
            className="w-16 h-16 rounded-full border-4 border-white shadow-lg shadow-gray-400/50 mx-2 inline-block"
          />
          <h1 className="text-green-600 mt-3">Nekki</h1>
          <p className="mt-2">
            Many professors are praised for being highly knowledgeable and experienced in their fields,
            bringing valuable real-world insights into the classroom. Supportive and accessible faculty members.
          </p>
        </div>

        {/* Card 2 */}
        <div className="ml-12 border-2 border-green-400 p-6 rounded-2xl bg-white shadow-lg shadow-gray-400/50 text-center mr-10 flex-shrink-0 w-[400px] h-[350px] cursor-pointer hover:scale-105 transition-transform duration-400 hover:shadow-lg">
          <img
            src={user2}
            alt="User 2"
            className="w-16 h-16 rounded-full border-4 border-white shadow-lg shadow-gray-400/50 mx-2 inline-block"
          />
          <h1 className="text-green-600 mt-3">Shikamaru</h1>
          <p className="mt-2">
            Events and activities are often highlighted as a positive aspect of the college experience.
            Students appreciate the variety of clubs, organizations, and social events available on campus.
          </p>
        </div>

        {/* Card 3 */}
        <div className="ml-12 border-2 border-green-400 p-6 rounded-2xl bg-white shadow-lg shadow-gray-400/50 text-center mr-10 flex-shrink-0 w-[400px] h-[350px] cursor-pointer hover:scale-105 transition-transform duration-400">
          <img
            src={user3}
            alt="User 3"
            className="w-16 h-16 rounded-full border-4 border-white shadow-lg shadow-gray-400/50 mx-2 inline-block"
          />
          <h1 className="text-green-600 mt-3">Hinata</h1>
          <p className="mt-2">
            Cafe and dining services are frequently mentioned in reviews, with students appreciating the
            variety and quality of food options available on campus. Comfortable and clean dining areas too.
          </p>
        </div>

        {/* Card 4 */}
        <div className="ml-12 border-2 border-green-400 p-6 rounded-2xl bg-white shadow-lg shadow-gray-400/50 text-center mr-10 flex-shrink-0 w-[400px] h-[350px] cursor-pointer hover:scale-105 transition-transform duration-400 ">
          <img
            src={user4}
            alt="User 4"
            className="w-16 h-16 rounded-full border-4 border-white shadow-lg shadow-gray-400/50 mx-2 inline-block"
          />
          <h1 className="text-green-600 mt-3">Itachi Uchiha</h1>
          <p className="mt-2">
            Campus facilities are often praised for being modern, well-maintained, and conducive to learning.
            Students appreciate libraries, study spaces, and recreational facilities that enhance experience.
          </p>
        </div>
      </div>

      {/* Right Arrow — fixed feel, always visible */}
      <button
        onClick={SlideForward}
        disabled={index === maxIndex}
        className="cursor-pointer absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-green-400 backdrop-blur px-4 py-4 rounded-full shadow ring-1 ring-black/10 mt-35 "
      >
        <img src={nextIcon} alt="Next" className="w-7 h-7" />
      </button>
    </div>
  );
};

export default Testimonials;
