import React from "react";
import { BiLogoGmail } from "react-icons/bi";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
const Contact = () => {
    const [result, setResult] = React.useState("");
    
      const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);
    
        formData.append("access_key", "df13ec46-6da0-43ea-a593-6da64f4eead8");
    
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
    
        const data = await response.json();
    
        if (data.success) {
          setResult("Form Submitted Successfully");
          event.target.reset();
          setTimeout(()=>{
            setResult("");
          },3000)

        } else {
          console.log("Error", data);
          setResult(data.message);
        }
      };
  return (
    <div name="contact" className="flex justify-between items-center">
      <div className="ml-35 p-2 w-1/2">
        <h1 className="font-bold text-3xl ml-1">Send Us a message</h1>

        <p className="m-1">
          We are here to assist you. If you have any questions <br /> or need
          more information about our university, <br /> please don't hesitate to
          get in touch with us. <br />
          Our friendly team is ready to help you with any <br />
          queries you may have.
        </p>
        <ul className="p-2 m-2">
          <li className="flex gap-5 items-center m-1">
            {" "}
            <BiLogoGmail className="text-2xl mt-1 cursor-pointer text-red-500" />{" "}
            jalalabbasj68@gmail.com
          </li>
          <li className="flex gap-5 items-center m-1 ">
            <FaPhoneAlt className="text-2xl  cursor-pointer mt-1 text-green-600" />{" "}
            03109740806{" "}
          </li>
          <li className="flex gap-5 items-center m-1 ">
            <FaLocationDot className="  cursor-pointer text-2xl mt-1 text-red-600" />{" "}
            Islamabad, Pakistan
          </li>
        </ul>
      </div>
      <div className=" w-1/2">
        <form action="" className="space-y-3" onSubmit={onSubmit}>
          <label className="">Enter your name : </label>
          <input
           className="w-full p-2  border-1 rounded-2xl"
            type="text "
            name="name"
            placeholder="Enter your name"
            required
          />
          <label>Enter your Phone no. :</label>
          <input type="phone" name="phone" placeholder="0343....." required
          className="w-full p-2  b-2 border-1 rounded-2xl" />
          <label>Enter your Message </label>
          <textarea className="w-full   border-1 rounded-2xl" name="message" rows="4" id=""></textarea>
          <button className=" bg-green-400 rounded-2xl w-20 items-center font-bold cursor-pointer ">
          
            Submit
          </button>
        </form>
        <span> {result}</span>
      </div>
    </div>
  );
};

export default Contact;
