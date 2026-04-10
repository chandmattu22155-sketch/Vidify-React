import React from 'react'

function SupportCard({ img, title, para }) {
    return (
        <div>

            <div className="bg-white rounded-xl shadow-md mt-4 p-2">

                <div className="flex items-start gap-4">

                    <img src={img} alt="doc" className=" h-12 object-contain" />
                    <div className='flex justify-between w-full'>
                        <div>
                            <h1 className="font-semibold text-lg">{title}</h1>
                            <p className="text-gray-600 text-sm ">
                                {para}
                            </p>
                        </div>

                        <img src='images/image21.png' className='bg-gray-300 shadow-2xl rounded-full h-10  hover:scale-110  transition-all duration-75' />

                    </div>
                </div>
            </div>


        </div>
    )
}

export default SupportCard

