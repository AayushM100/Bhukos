import React from "react";
import snacks from "../data/snacks";

export default function Snackcard(props) {
  return (
    
<div className='flex items-center justify-center min-h-screen from-[#F9F5F3] via-[#F9F5F3] to-[#F9F5F3] bg-linear-to-br px-2'>
    <div className='w-full max-w-md  mx-auto bg-white rounded-3xl shadow-xl overflow-hidden'>
        <div className='max-w-md mx-auto'>
          <div className='h-59' src='background-image:url(https://imgs.search.brave.com/-3Ql9bh2D2icWW4WdL6NTzaz01k2vTqLdQTzhegWeI4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zZXJ2/aWNlcy5rcG5mcmVz/aC5jb20vbWVkaWEv/djEvcHJvZHVjdHMv/aW1hZ2VzLzM4ZDBk/NjBhLTgyNTAtNGQy/MS1iY2NhLWFkYWQ5/NjVlZGI1Yi9wYXJs/ZS1oaWRlLXNlZWst/Y2hvY29sYXRlLWNo/aXAtYmlzY3VpdHMu/d2VicD9jX3R5cGU9/QzE'>
           </div>
          <div className='p-4 sm:p-6'>
            <p className='font-bold text-gray-700 text-[22px] leading-7 mb-1'>{props.name}</p>
            <div className='flex flex-row'>
              
              <p className='text-[17px] font-bold text-[#0FB478]'>{props.rating}</p>
            </div>
            <p className='text-[#7C7C80] font-[15px] mt-6'>{props.description}</p>


              <button className='block mt-10 w-full px-4 py-3 font-medium tracking-wide text-center capitalize transition-colors duration-300 transform bg-[#FFC933] rounded-[14px] hover:bg-[#FFC933DD] focus:outline-none focus:ring focus:ring-teal-300 focus:ring-opacity-80'>
                  Log  
              </button>
            <button className='block mt-1.5 w-full px-4 py-3 font-medium tracking-wide text-center capitalize transition-colors duration-300 transform rounded-[14px] hover:bg-[#F2ECE7] hover:text-[#000000dd] focus:outline-none focus:ring focus:ring-teal-300 focus:ring-opacity-80'>
                  WishList
              </button>
          </div>
        </div>
    </div>
</div>
  );
}



