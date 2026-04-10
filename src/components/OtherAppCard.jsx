import React from 'react'

function OtherAppCard({ img, title, description, features }) {
    return (
        <div className='flex flex-col lg:flex-row gap-4 lg:gap-8 items-center'>

            <img 
                src={img} 
                className='h-40 sm:h-52 lg:h-60 object-contain' 
            />

            
            <div className='w-full'>

                <h1 className='font-semibold text-base sm:text-lg lg:text-xl'>
                    {title}
                </h1>

                <p className='text-gray-700 text-sm sm:text-base mt-2'>
                    {description}
                </p>

             
                <ul className='mt-4 ml-4 list-disc text-xs sm:text-sm text-gray-600 space-y-1'>
                    {features.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>

            </div>
        </div>
    )
}

export default OtherAppCard