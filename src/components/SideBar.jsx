import React from 'react'
import SideBarLogo from './SideBarLogo'

function SideBar({ closeSidebar }) {
  return (
    <div className="w-64 bg-white shadow-2xl min-h-screen p-4 overflow-y-auto">

   
      <div className="flex justify-between items-center mb-4">
        <h1 className="font-bold text-lg">Menu</h1>

        {closeSidebar && (
          <button 
            onClick={closeSidebar}
            className="text-2xl font-bold hover:text-red-500 md:hidden"
          >
            ✖
          </button>
        )}
      </div>

   
      <SideBarLogo img='images/side-image1.png' title='Home' />
      <SideBarLogo img='images/side-image2.png' title='Orders' />
      <SideBarLogo img='images/side-image3.png' title='Products' />
      <SideBarLogo img='images/side-image4.png' title='Customers' />
      <SideBarLogo img='images/side-image5.png' title='Content' />
      <SideBarLogo img='images/side-image-6.png' title='Finances' />
      <SideBarLogo img='images/side-image7.png' title='Analytics' />
      <SideBarLogo img='images/side-image-8.png' title='Marketing' />
      <SideBarLogo img='images/side-image-9.png' title='Discounts' />

      <h1 className='font-semibold mt-4 text-blue-500'>Sales Channels</h1>
      <SideBarLogo img='images/side-image10.png' title='Online Store' />
      <SideBarLogo img='images/side-image11.png' title='Point of Sales' />
      <SideBarLogo img='images/side-image-12.png' title='Shop' />

      <h1 className='font-semibold mt-4 text-blue-500'>Apps</h1>
      <SideBarLogo img='images/side-image13.png' title='Vidify' />

     
      <button className='w-full my-2 hover:bg-gray-300 hover:scale-105 transition-all duration-200 hover:shadow-xl cursor-pointer rounded-2xl p-2 text-left'>
        Generate Video
      </button>

      <button className='w-full my-2 hover:bg-gray-300 hover:scale-105 transition-all duration-200 hover:shadow-xl cursor-pointer rounded-2xl p-2 text-left'>
        Subscription Plan
      </button>

    </div>
  )
}

export default SideBar