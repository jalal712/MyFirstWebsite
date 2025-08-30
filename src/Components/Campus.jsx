import React from 'react'
import gallery1 from '../assets/gallery-1.png'
import gallery2 from '../assets/gallery-2.png'  
import gallery3 from '../assets/gallery-3.png'
import gallery4 from '../assets/gallery-4.png'
import arrow from '../assets/white-arrow.png'
const Campus = () => {
  return (
 <div  name="campus">        <div className="flex justify-center gap-10 items-center ml-10 box-border mb-10 mr-10">
            <img src={gallery1} alt="gallery1" className="w-72 h-72 rounded-3xl cursor-pointer object-cover"/>
            <img src={gallery2} alt="gallery2" className="w-72 h-72 rounded-3xl cursor-pointer object-cover"/>
            <img src={gallery3} alt="gallery3" className="w-72 h-72 rounded-3xl cursor-pointer object-cover"/>
            <img src={gallery4} alt="gallery4" className="w-72 h-72 rounded-3xl cursor-pointer object-cover"/>
           
    </div>
    <div className='flex justify-center mb-10 '>
        <button className='bg-green-400 text-white px-6 py-2 rounded-full flex items-center gap-2 hover:bg-green-500 transition duration-300 cursor-pointer'>
            View All Photos
            <img src={arrow} alt="arrow" className='w-4 h-4'/>
        </button>
    </div>
   </div>

  )
}

export default Campus