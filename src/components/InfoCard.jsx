import React from 'react'

function InfoCard({ img, title, para, button, buttontitle }) {
  return (
    <div className="m-4">

      <div className="flex flex-col md:flex-row items-center 
      bg-white rounded-2xl shadow-md overflow-hidden">

        {/* Image */}
        <img 
          src={img} 
          alt="card" 
          className="w-full md:w-1/3 h-40 md:h-auto object-cover"
        />

        <div className="p-4 md:p-6 flex-1">

          <h1 className="font-semibold text-sm md:text-lg mb-2">
            {title}
          </h1>

          <p className="text-xs md:text-sm text-gray-600 mb-4">
            {para}
          </p>

         
          <div className="flex items-center border rounded-xl 
          w-fit px-4 py-2 gap-2 hover:bg-gray-100 cursor-pointer transition">

            <img 
              src={button} 
              alt="btn" 
              className="h-4 object-contain"
            />

            <span className="text-xs md:text-sm font-medium">
              {buttontitle}
            </span>

          </div>

        </div>
      </div>

    </div>
  )
}

export default InfoCard