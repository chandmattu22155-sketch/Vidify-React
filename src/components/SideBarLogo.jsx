import React from 'react'

function SideBarLogo({ img, title }) {
  return (
    <button className='flex items-center w-full my-2 hover:bg-gray-300 
    hover:scale-105 transition-all duration-200 hover:shadow-xl 
    cursor-pointer rounded-2xl p-2 gap-3'>

      <img src={img} alt="icon" className="h-5 ml-2" />
      <h1 className='font-semibold'>{title}</h1>

    </button>
  )
}

export default SideBarLogo
