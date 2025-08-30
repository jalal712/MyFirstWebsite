import React from "react";
import picture1 from "../assets/program-1.png";
import picture2 from "../assets/program-2.png";
import picture3 from "../assets/program-3.png";
import p1 from "../assets/program-icon-1.png";
import p2 from "../assets/program-icon-2.png";
import p3 from "../assets/program-icon-3.png";

const Programs = () => {
  return (
    <div name ="program">
    

      <div className="flex justify-center gap-20 items-center ml-10 box-border mb-10">
        
        {/* Program 1 */}
        <div className="relative w-72 h-72 group">
          <img
            src={picture1}
            alt=""
            className="w-full h-full rounded-3xl cursor-pointer "
          />

          <div className="absolute inset-0 bg-green-400 bg-opacity-50 rounded-3xl flex flex-col items-center justify-center opacity-9  group-hover:opacity-100 transition-duration-500 cursor-pointer text-white font-bold text-lg">
            <img src={p1} alt="icon" className="w-8 h-8 " />
            <h1> undergraduate</h1>
          </div>
        </div>

        {/* Program 2 */}
        <div className="relative w-72 h-72 group">
          <img
            src={picture2}
            alt=""
            className="w-full h-full rounded-3xl cursor-pointer object-cover"
          />
          <div className="absolute inset-0 bg-green-400  cursor-pointer rounded-3xl flex flex-col justify-center items-center opacity-20 group-hover:opacity-100 font-bold text-white">
            <img src={p2} alt="icon" className="w-8 h-8  bg-green-400" />
            <h1>PostGradute</h1>
          </div>
        </div>

        {/* Program 3 */}
        <div className="relative w-72 h-72 group">
          <img
            src={picture3}
            alt=""
            className="w-full h-full rounded-3xl cursor-pointer object-cover"
          />
          <div className="absolute  opacity-15 group-hover:opacity-100 flex flex-col justify-center items-center inset-0 bg-green-400 rounded-3xl cursor-pointer font-bold text-white">
            <img src={p3} alt="icon" className="w-8 h-8 " />
            <h1> PhD</h1>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Programs;
