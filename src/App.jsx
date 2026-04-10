import { useState } from 'react'
import Navbar from './components/Navbar'
import './App.css'
import SideBar from './components/SideBar'
import Main from './components/Main'
import InfoCard from './components/InfoCard'
import SupportBox from './components/SupportBox'
import OtherAppsBox from './components/OtherAppsBox'

function App() {
  const [isOpen, setOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">


      <Navbar toggleSidebar={() => setOpen(!isOpen)} />


      <div className={`fixed top-0 left-0 h-full z-50 transform 
        ${isOpen ? "translate-x-0" : "-translate-x-full"} 
        transition-transform duration-300 md:hidden`}>

        <SideBar closeSidebar={() => setOpen(false)} />
      </div>

      <div className="flex flex-1">


        <div className="hidden md:block">
          <SideBar />
        </div>

        <div className="flex-1 bg-gray-100 w-full">
          <Main />

          <InfoCard
            img='images/image-15.png'
            title='Generate Stunning AI-Videos from Product Images'
            para='Turn your product images into scroll-stopping marketing videos in seconds.'
            button='images/image-16.png'
            buttontitle='Generate AI Video'
          />

          <SupportBox />

          <InfoCard
            img='images/23.png'
            title='Want to schedule a call?'
            para='We have marketing experts ready to help you.'
            button='images/24.png'
            buttontitle='Talk to Vidify'
          />

          <OtherAppsBox />
        </div>

      </div>
    </div>
  )
}

export default App