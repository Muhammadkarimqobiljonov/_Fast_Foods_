import React from 'react'
import logo_foot from '../assets/logo_1.png'
import footer_nav from '../assets/footer_nav.png'


const Footer = () => {
  return (
    <footer className='bg-[#FAFAFA]'>
      <div className='w-[1250px] mx-auto'>

        <div>
          <ul className='flex  justify-between pt-[100px]'>
            <li><a href="#"><img className='w-[70px]' src={logo_foot} alt="img" /><span className='text-[#555555] text-[18px] font-[450]'><br /> Savor the artistry where <br /> every dish is a culinary <br /> masterpiece</span></a></li>
            <li><a className='text-[20px] font-[550]' href="#">Useful links <br /> <span className='text-[#555555] text-[18px] font-[450]'>About us <br /> Blogs <br /> FAQ <br /> Events</span></a></li>
            <li><a className='text-[20px] font-[550]' href="#">Main Menu <br /> <span className='text-[#555555] text-[18px] font-[450]'>Home <br /> Home <br /> Menus <br /> Reservation</span></a></li>
            <li><a className='text-[20px] font-[550]' href="#">Contact Us <br /> <span className='text-[#555555] text-[18px] font-[450]'>example@email.com <br /> +64 958 248 966 <br /> Social media</span></a></li>
          </ul>

        </div>

        <div className='flex justify-start gap-[150px] mt-[100px] items-center'>
          <div>
            <img className='w-[270px] cursor-pointer' src={footer_nav} alt="" />
          </div>
          <div>
            <p className='text-[#555555] font-[400] text-[17px]'>Copyright 2023 Dscode | All rights reserved</p>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer

