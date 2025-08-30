import React from 'react'

const Footer = () => {
  return (
    <div className=' border-t mt-[40px] flex justify-between p-6 bg-gray-200'>
        <p> @2025 , KUML All rights reserved</p>
         <p>@Made by Jalal ud deen</p>
        <ul className='flex flex-row gap-5'> 
            <li> Terms of Service </li>
            <li> Privacy policy </li>
        </ul>
    </div>
  )
}

export default Footer