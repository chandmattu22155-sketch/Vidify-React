import React from 'react'
import SupportCard from './SupportCard'


function SupportBox() {
    return (
        <div>
            <div className='h-105 bg-gray-100 rounded-2xl m-5 shadow-2xl p-4'>
                <h2 className='font-semibold'>Drive More Sales with Vidify AI Product Videos</h2>
                <p className='text-sm'>Transform product marketing & your brand presence with stunning videos.</p>
                <div>
                    
                    <SupportCard img='images/image17.png' title='Documentation'   para='Read our step-by-step guideline to explore and master every Vidify feature.' />
                    <SupportCard img='images/image18.png' title='Support' para='Our team is always ready to help reach out any time to solve issue.'/>
                    <SupportCard img='images/20.png' title='Vidify Walkthroughs' para='Book a session with our experts and learn how to get most out of vidify.'/>
                     
                </div>

            </div>
        </div>

    )
}

export default SupportBox