import React from 'react'


function Navbar({ toggleSidebar }) {
    return (
        <div className="bg-zinc-800  sticky  top-0 z-50  px-4 py-2">

            <div className="flex  items-center justify-between">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden text-white text-2xl mr-2"
                >
                    ☰
                </button>

                <img src="images/nav-logo.png" className="h-8 object-cover" />
                <input type="text" placeholder="Search" className="hidden md:block bg-white text-sm md:text-lg font-semibold rounded-3xl h-8 text-black px-4 outline-none w-full max-w-md mx-4" />

                <div className="flex items-center gap-3 md:gap-6">

                    <img src="images/nav-iamge1.png" className="h-6 md:h-8 hover:bg-gray-600 rounded-md p-1 cursor-pointer" />
                    <img src="images/nav-image2.png" className="h-6 md:h-8 hover:bg-gray-600 rounded-md p-1 cursor-pointer" />

                    <div className="flex items-center bg-black gap-2 rounded-xl px-2 py-1">
                        <h5 className="hidden md:block text-white text-sm"> Stellar Interiors </h5>
                        <img src="images/nav-image3.png" className="w-7 h-7 md:w-8 md:h-8 rounded-lg" />
                    </div>
                </div>
            </div>

            <div className="mt-2 md:hidden">
                <input type="text" placeholder="Search" className="w-full bg-white text-sm font-semibold rounded-3xl h-8 text-black px-4 outline-none" />
            </div>



        </div>
    )
}

export default Navbar

