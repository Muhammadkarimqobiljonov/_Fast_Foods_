import React from 'react'
import section_img from '../assets/section_img.png'
import section_second from '../assets/section)_second.png'
import section_three from '../assets/section_three.png'

const Section = () => {
  return (
    <section className='bg-[#FAFAFA]'>
      <div className='w-[1250px] mx-auto'>
        <div className='flex justify-between h-[500px] items-center pt-[180px]'>
          <div>
            <img className='w-[400px]' src={section_img} alt="" />
          </div>
          <div>
            <h3 className='text-[#FF6868] text-[20px] mb-[20px]'>Testimonials</h3>
            <h2 className='text-black text-[50px] mb-[20px] font-[600]'>What Our Customers <br /> Say About Us</h2>
            <p className='text-[#555555] text-[16px] font-[400] mb-[20px]'>“I had the pleasure of dining at Foodi last night, and <br /> I'm still raving about the experience! The attention to <br /> detail in presentation and service was impeccable”</p>
            <div>
              <img className='w-[360px] mt-[20px]' src={section_second} alt="" />
            </div>
          </div>
        </div>


        <div className='flex justify-between pt-[200px] items-center'>

          <div>
            <h3 className='text-[#FF6868] text-[20px] mb-[20px]'>Testimonials</h3>
            <h2 className='text-black text-[50px] mb-[20px] font-[600]'>What Our Customers <br /> Say About Us</h2>
            <p className='text-[#555555] text-[16px] font-[400] mb-[20px]'>“I had the pleasure of dining at Foodi last night, and <br /> I'm still raving about the experience! The attention to <br /> detail in presentation and service was impeccable”</p>
            <div>
              <button className='cursor-pointer mt-[10px] bg-[#39DB4A] text-[#FFFFFF] text-[16px] font-[500] rounded-[20px] w-[150px] h-[35px]'>Explore</button>
            </div>
          </div>


          <div>
            <img className='w-[500px] cursor-pointer' src={section_three} alt="" />
          </div>

        </div>
      </div>
    </section>
  )
}

export default Section
