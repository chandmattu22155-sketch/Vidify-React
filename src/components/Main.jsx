import React from 'react'

function Main() {
  return (
    <div>
        <div className='mt-2 ml-6 gap-4 flex'>
            <img src='images/side-image13.png' alt="logo" className='h-8'/>
            <h1 className='font-semibold text-2xl font-serif hover:text-blue-700'>Vidify</h1>
        </div>
        <hr className='mt-4 text-gray-400'/>
        <h1 className='mt-6 font-bold text-2xl ml-12' >Welcome to Vidify</h1>
        <h1 className='mt-2 font-semibold text-sm ml-12' >Enhance your video creation with the power of AI</h1>

       <div className='bg-white shadow-2xl h-40 m-6 mt-4 border-none rounded-2xl p-2'>
        <div className='flex justify-between'>
            <div className='flex'>
             <h1 className='text-sm font-semibold p-2'>Video Generator</h1>
        <img src="images/image-14.png" className='h-3 mt-3 '/>
            </div>
      
        <button className='rounded-xl  bg-gray-200 text-black text-sm p-2 ml-5 font-semibold'>Upgrade your plan</button>

      
        </div>
          <h4 className='text-sm font-serif ml-2 mt-2'>Current Plan:</h4>
          <h5 className='text-sm font-semibold  p-2'>Explorer - 2 AI videos / Month</h5>
          <h4 className='text-sm font-semibold ml-2'>0 / 2 Videos</h4>

          <div className='w-full bg-gray-200 rounded-full h-3 mt-2'>
             <div className='bg-green-700 rounded-2xl h-3' style={{ width:"80%" }} >
             
             </div>
          </div>

       </div>


    </div>
  )
}

export default Main


