import { Button } from '@/components/ui/button'
import React from 'react'
import { Plus_Jakarta_Sans, plusjakartasans, spacegrotesk } from '../layout'

const Home_Content = () => {
    return (
        <div className="w-full min-h-screen mt-36">
            <div className="flex max-lg:flex-col gap-7">
                <div className="flex-1 lg:flex-3 bg-linear-to-br from-[rgba(255,250,243,0.9)] to-[rgba(246,240,230,0.85)] min-h-40 rounded-4xl px-4 sm:px-7 py-6 sm:py-8 space-y-4">
                    <h1 className={`text-[#115E59] ${plusjakartasans.className} font-bold uppercase tracking-widest text-xs sm:text-sm`}>
                        SMIT Grand Coding Night 2026
                    </h1>
                    <h1 className={`${spacegrotesk.className} font-bold tracking-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl`}>
                        Find help faster. Become help that matters.
                    </h1>
                    <h1 className={`${plusjakartasans.className} text-gray-500 text-sm sm:text-base md:text-lg`}>
                        HelpHub AI is a community-powered support network for students, mentors, creators, and builders. Ask for help, offer help, track impact, and let AI surface smarter matches across the platform.
                    </h1>
                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <Button className={`${plusjakartasans.className} shadow-2xl font-bold px-4 py-6 text-base sm:text-md rounded-full bg-linear-to-br from-teal-700 to-teal-400 hover:-translate-y-0.5 duration-500 cursor-pointer`}>
                            Open product demo
                        </Button>
                        <Button variant="outline" className={`${plusjakartasans.className} px-4 py-6 text-base sm:text-md rounded-full font-bold`}>
                            Post a request
                        </Button>
                    </div>

                    <div className='md:flex items-center gap-4 max-md:space-y-5 '>
                        <div className='bg-[#FFFAF2] px-4 py-7 space-y-4 rounded-2xl shadow-xl' >
                            <h1 className='uppercase'>member</h1>
                            <h1 className='text-4xl'>384+</h1>
                            <h1 className={`${plusjakartasans.className} text-gray-500`} >Students, mentors, and helpers in the loop.</h1>
                        </div>
                        <div className='bg-[#FFFAF2] px-4 py-7 space-y-4 rounded-2xl shadow-xl' >
                            <h1 className='uppercase'>Requests</h1>
                            <h1 className='text-4xl'>54+</h1>
                            <h1 className={`${plusjakartasans.className} text-gray-500`} >Support posts shared across learning journeys.</h1>
                        </div>
                        <div className='bg-[#FFFAF2] px-4 py-7 space-y-4 rounded-2xl shadow-xl' >
                            <h1 className='uppercase'>Solved</h1>
                            <h1 className='text-4xl'>23+</h1>
                            <h1 className={`${plusjakartasans.className} text-gray-500`} >Problems resolved through fast community action.</h1>
                        </div>
                    </div>
                </div>
                <div className="flex-1 lg:flex-2 bg-[#173430] min-h-40 rounded-4xl px-4 sm:px-7 py-6 sm:py-8 space-y-5">
                    <h1 className='text-background'>Live product feel</h1>
                    <h1 className='text-background text-4xl tracking-tight'>More than a form. More like an ecosystem.</h1>
                    <h1 className={`${plusjakartasans.className} text-background text-gray-300`}>A polished multi-page experience inspired by product platforms, with AI summaries, trust scores, contribution signals, notifications, and leaderboard momentum built directly in HTML, CSS, JavaScript, and LocalStorage.</h1>
                    <div className='space-y-4'>

                        <div className='rounded-4xl pl-5 pr-9 pb-9 pt-4 bg-[#E2E2DA]'>
                            <h1 className={`${spacegrotesk.className} mb-4 text-xl font-bold`}>AI request intelligence</h1>
                            <h1 className={`${plusjakartasans.className}`}>Auto-categorization, urgency detection, tags, rewrite suggestions, and trend snapshots.</h1>
                        </div>
                        <div className='rounded-4xl pl-5 pr-9 pb-9 pt-4 bg-[#E2E2DA]'>
                            <h1 className={`${spacegrotesk.className} mb-4 text-xl font-bold`}>Community trust graph</h1>
                            <h1 className={`${plusjakartasans.className}`}>Badges, helper rankings, trust score boosts, and visible contribution history.</h1>
                        </div>
                        <div className='rounded-4xl pl-5 pr-9 pb-9 pt-4 bg-[#E2E2DA]'>
                            <h1 className={`${spacegrotesk.className} mb-4 text-xl font-bold`}>92%</h1>
                            <h1 className={`${plusjakartasans.className}`}>Top trust score currently active across the sample mentor network.</h1>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home_Content
