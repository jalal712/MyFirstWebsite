import React from 'react'
import aboutImg from '../assets/about.png'
import play from '../assets/play-icon.png'
const About = ({About}) => {
  return (
    <div name="about" className='flex flex-row justify-between gap-10 ' >
         
        <div className="ml-10 mt-10 mb-10 flex flex-col gap-4 relative">
            <img src={aboutImg} alt="about" className=" w-150  rounded-3xl "/>
            <div>
            <img src={play} alt="play" className="w-20 absolute inset-0 flex justify-center items-center ml-50 mt-50  cursor-pointer"/>
        </div>
        </div>
        <div className="ml-10 mt-10 mb-10 w-1/2"> 
            <h1 className='font-bold text-3xl text-green-300'>Welcome to Modern University</h1>
<div className='text-lg mt-4 space-y-4 text-gray-600'>
<p>Our <strong>academic excellence</strong> ensures that students achieve success in every field of life.</p>
<p>We provide world-class <strong>research facilities</strong> and encourage <strong>innovation</strong> in technology and sciences.</p>
<p>Join a vibrant <strong>campus community</strong> where knowledge, leadership, and creativity come together.</p>
<p>Experience a diverse and inclusive environment that fosters personal and professional growth.</p>
<p>Our dedicated faculty are committed to mentoring and guiding students towards their goals.</p>
        </div>
        </div>
    </div>
  )
}

export default About