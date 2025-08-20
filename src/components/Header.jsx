import React from 'react'
import Logo from '../assets/logo_1.png'
import search from '../assets/search.png'
import Phone from '../assets/phone.png'
import main_girl from '../assets/Screenshot 2025-08-18 155644.png'

const Header = () => {
    return (
        <div className='bg-[#FAFAFA]'>
            <header className='w-[1250px] mx-auto'>
                <nav className='h-[100px] flex items-center justify-between'>
                    <div>
                        <img className='cursor-pointer w-[100px]' src={Logo} alt="" />
                    </div>
                    <ul className='flex gap-[40px]'>
                        <li><a className='font-[500]' href="#">Home</a></li>
                        <li><a className='font-[500]' href="#">Menu</a></li>
                        <li><a className='font-[500]' href="#">Services</a></li>
                        <li><a className='font-[500]' href="#">Offers</a></li>
                    </ul>
                    <div className='flex items-center gap-[20px]'>
                        <img className='w-[20px] h-[20px]' src={search} alt="" />
                        <div className='flex w-[140px] items-center bg-[#39DB4A] justify-center gap-[5px] h-[35px] rounded-[20px]'>
                            <img className='w-[30px]' src={Phone} alt="" />
                            <div className='cursor-pointer'>
                                <p className='font-[500] text-[15px] text-white'>Contact</p>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className='flex items-center justify-between'>
                    <div>
                        <h2 className='text-black font-[700] text-[45px] mb-[30px]'>Dive into Delights <br /> Of Delectable <span className='text-green-500'>Food</span></h2>
                        <p className='text-=[19px] font-[400] mb-[30px]'>Where Each Plate Weaves a Story of Culinary <br /> Mastery and Passionate Craftsmanship</p>
                        <div className='flex items-center justify-center gap-[20px] mr-[150px]'>
                            <div className='bg-[#39DB4A] text-white w-[140px] h-[40px] rounded-[30px] flex items-center justify-center cursor-pointer'>
                                Order now
                            </div>
                            <div>
                                Watch video
                            </div>
                        </div>
                    </div>

                    <div>
                        <img className='w-[500px]' src={main_girl} alt="" />
                    </div>
                </div>
            </header>
        </div>
    )
}

export default Header
