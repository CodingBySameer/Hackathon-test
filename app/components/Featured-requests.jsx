import React from 'react'
import { plusjakartasans, spacegrotesk } from '../layout'
import { Button } from '@/components/ui/button'

const Featured_Requests = () => {
    return (
        <div>
            <div className={`${plusjakartasans.className} flex items-center justify-start flex-col gap-5 mt-15`}>
                <h1 className={`${spacegrotesk.className} uppercase text-md tracking-widest text-[#115E59] text-start w-full`}>Featured requests</h1>
                <div className='max-sm:flex-col flex max-sm:space-y-6 items-center justify-between w-full'>
                    <h1 className={`${spacegrotesk.className} text-lg sm:text-2xl md:text-4xl`}>Community problems currently in motion</h1>
                    <Button className={`${spacegrotesk.className} py-5 px-6 font-bold rounded-full text-md`} variant='outline'>Try onboarding AI</Button>
                </div>
                <div className='max-lg:flex-col flex max-lg:space-y-5 items-center gap-4'>
                    <div className='flex-1 bg-[#FEF9F1] px-5 py-5 flex flex-col gap-5 rounded-4xl shadow-2xl'>
                        <div className='flex items-center justify-start gap-2.5 rounded-full'>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Web Development</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#F9E4DB] text-[#DC2626]`} >High</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Open</h1>
                        </div>
                        <h1 className={`${spacegrotesk.className} text-xl`}>Need help making my portfolio responsive before demo day</h1>
                        <h1 className={`${plusjakartasans.className} text-gray-500`}>My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.</h1>
                        <div className='flex items-center justify-start gap-2.5 rounded-full'>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold whitespace-nowrap text-xs sm:text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Web Development</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#F9E4DB] text-[#DC2626]`} >High</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Open</h1>
                        </div>
                        <h1 className={`${spacegrotesk.className}`}>Sara Noor</h1>
                        <div className='flex items-center justify-between'>
                            <div>
                                <h1>Karachi • 1 helper</h1>
                                <h1>interested</h1>
                            </div>
                            <button varian='outline' className={`${spacegrotesk.className} bg-white px-4 py-4 rounded-full`}>Open details</button>
                        </div>
                    </div>
                    <div className='flex-1 bg-[#FEF9F1] px-5 py-5 flex flex-col gap-5 rounded-4xl shadow-2xl'>
                        <div className='flex items-center justify-start gap-2.5 rounded-full'>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Web Development</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#F9E4DB] text-[#DC2626]`} >High</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Open</h1>
                        </div>
                        <h1 className={`${spacegrotesk.className} text-xl`}>Need help making my portfolio responsive before demo day</h1>
                        <h1 className={`${plusjakartasans.className} text-gray-500`}>My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.</h1>
                        <div className='flex items-center justify-start gap-2.5 rounded-full'>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Web Development</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#F9E4DB] text-[#DC2626]`} >High</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Open</h1>
                        </div>
                        <h1 className={`${spacegrotesk.className}`}>Sara Noor</h1>
                        <div className='flex items-center justify-between'>
                            <div>
                                <h1>Karachi • 1 helper</h1>
                                <h1>interested</h1>
                            </div>
                            <button varian='outline' className={`${spacegrotesk.className} bg-white px-4 py-4 rounded-full`}>Open details</button>
                        </div>
                    </div>

                   <div className='flex-1 bg-[#FEF9F1] px-5 py-5 flex flex-col gap-5 rounded-4xl shadow-2xl'>
                        <div className='flex items-center justify-start gap-2.5 rounded-full'>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold sm:text-sm whitespace-nowrap text-xs rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Web Development</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#F9E4DB] text-[#DC2626]`} >High</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Open</h1>
                        </div>
                        <h1 className={`${spacegrotesk.className} text-xl`}>Need help making my portfolio responsive before demo day</h1>
                        <h1 className={`${plusjakartasans.className} text-gray-500`}>My HTML/CSS portfolio breaks on tablets and I need layout guidance before tomorrow evening.</h1>
                        <div className='flex items-center justify-start gap-2.5 rounded-full'>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold whitespace-nowrap text-xs sm:text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Web Development</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#F9E4DB] text-[#DC2626]`} >High</h1>
                            <h1 className={`${plusjakartasans.className} px-3 py-2 font-bold text-sm rounded-full capitalize bg-[#EAEFE6] text-[#115E59]`} >Open</h1>
                        </div>
                        <h1 className={`${spacegrotesk.className}`}>Sara Noor</h1>
                        <div className='flex items-center justify-between'>
                            <div>
                                <h1>Karachi • 1 helper</h1>
                                <h1>interested</h1>
                            </div>
                            <button varian='outline' className={`${spacegrotesk.className} bg-white px-4 py-4 rounded-full`}>Open details</button>
                        </div>
                    </div>
                </div>
            </div>


            <h1 className={`${plusjakartasans.className} max-sm:text-align text-sm sm:text-lg text-gray-500 mt-10 mb-15 `}>HelpHub AI is built as a premium-feel, multi-page community support product using HTML, CSS, JavaScript, and LocalStorage.</h1>
        </div>
    )
}

export default Featured_Requests
