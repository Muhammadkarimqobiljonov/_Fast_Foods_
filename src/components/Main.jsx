import React from 'react'
import food from '../assets/food.png'
import Main_src from '../assets/main_str.png'
import Main_next from '../assets/main_next.png'

const Main = () => {
    return (
        <div className='bg-[#FAFAFA]'>
            <main className='w-[1250px] mx-auto'>
                <h3 className='text-center text-[20px] text-[#FF6868] font-bold pt-[40px]'>Customer Favorites</h3>
                <h2 className='text-[45px] text-[#000000] font-[600] text-center pt-[20px]'>Popular Categories</h2>

                <div className='flex justify-between items-center mt-[70px]'>
                    <div className='cursor-pointer h-[245px] w-[275px] bg-[#FFFFFF] shadow-[0px_0px_10px_1px_#0000001A] rounded-[20px]'>
                        <img className='w-[150px] ml-[68px] mt-[20px]' src={food} alt="img" />
                        <h3 className='text-center text-[#1E1E1E] text-[23px] font-[600]'>Main Dish</h3>
                        <p className='text-[#555555] text-center mt-[10px]'>(86 dishes)</p>
                    </div>

                    <div className='cursor-pointer h-[245px] w-[275px] bg-[#FFFFFF] shadow-[0px_0px_10px_1px_#0000001A] rounded-[20px]'>
                        <img className='w-[150px] ml-[68px] mt-[20px]' src={food} alt="img" />
                        <h3 className='text-center text-[#1E1E1E] text-[23px] font-[600]'>Main Dish</h3>
                        <p className='text-[#555555] text-center mt-[10px]'>(86 dishes)</p>
                    </div>

                    <div className='cursor-pointer h-[245px] w-[275px] bg-[#FFFFFF] shadow-[0px_0px_10px_1px_#0000001A] rounded-[20px]'>
                        <img className='w-[150px] ml-[68px] mt-[20px]' src={food} alt="img" />
                        <h3 className='text-center text-[#1E1E1E] text-[23px] font-[600]'>Main Dish</h3>
                        <p className='text-[#555555] text-center mt-[10px]'>(86 dishes)</p>
                    </div>

                    <div className='cursor-pointer h-[245px] w-[275px] bg-[#FFFFFF] shadow-[0px_0px_10px_1px_#0000001A] rounded-[20px]'>
                        <img className='w-[150px] ml-[68px] mt-[20px]' src={food} alt="img" />
                        <h3 className='text-center text-[#1E1E1E] text-[23px] font-[600]'>Main Dish</h3>
                        <p className='text-[#555555] text-center mt-[10px]'>(86 dishes)</p>
                    </div>
                </div>

                <div className='mt-[140px] flex justify-between items-center'>
                    <div>
                        <h3 className='text-[18px] text-[#FF6868] font-[600]'>Special Dishes</h3>
                        <h2 className='text-[#000000] font-[600] text-[40px] mt-[20px]'>Standout Dishes <br /> From Our Menu</h2>
                    </div>

                    <div>
                        <img className='w-[150px] mt-[60px]' src={Main_src} alt="" />
                    </div>
                </div>


                <div className='flex justify-between items-center mt-[20px]'>
                    <div>
                        <img className='cursor-pointer w-[280px]' src={Main_next} alt="" />
                    </div>
                    <div>
                        <img className='cursor-pointer w-[280px]' src={Main_next} alt="" />
                    </div>
                    <div>
                        <img className='cursor-pointer w-[280px]' src={Main_next} alt="" />
                    </div>
                    <div>
                        <img className='cursor-pointer w-[280px]' src={Main_next} alt="" />
                    </div>

                </div>
            </main>
        </div>
    )
}

export default Main
