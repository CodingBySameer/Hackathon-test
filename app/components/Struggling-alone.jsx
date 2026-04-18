import { Button } from '@/components/ui/button'
import React from 'react'
import { plusjakartasans, spacegrotesk } from '../layout'

const Struggling_Alone = () => {
    return (
        <div className={`${plusjakartasans.className} flex items-center justify-start flex-col gap-5 mt-15`}>
            <h1 className={`${spacegrotesk.className} uppercase text-md tracking-widest text-[#115E59] text-start w-full`}>Core flow</h1>
            <div className='max-sm:flex-col flex max-sm:space-y-6 items-center justify-between w-full'>
                <h1 className={`${spacegrotesk.className} text-lg sm:text-2xl md:text-4xl`}>From struggling alone to solving together</h1>
                <Button className={`${spacegrotesk.className} py-5 px-6 font-bold rounded-full text-md`} variant='outline'>Try onboarding AI</Button>
            </div>
            <div className='max-md:flex-col max-md:space-y-5 flex items-center gap-4'>
                <div className='flex-1 bg-[#FEF9F1] px-5 py-5 flex flex-col gap-5 rounded-4xl shadow-2xl'>
                    <h1 className={`${spacegrotesk.className} text-xl`}>Ask for help clearly</h1>
                    <h1 className={`${plusjakartasans.className} text-gray-500`}>Create structured requests with category, urgency, AI suggestions, and tags that attract the right people.</h1>
                </div>
                <div className='flex-1 bg-[#FEF9F1] px-5 py-5 flex flex-col gap-5 rounded-4xl shadow-2xl'>
                    <h1 className={`${spacegrotesk.className} text-xl`}>Discover the right people</h1>
                    <h1 className={`${plusjakartasans.className} text-gray-500`}>Use the explore feed, helper lists, notifications, and messaging to move quickly once a match happens.</h1>
                </div>
                <div className='flex-1 bg-[#FEF9F1] px-5 py-5 flex flex-col gap-5 rounded-4xl shadow-2xl'>
                    <h1 className={`${spacegrotesk.className} text-xl`}>Track real contribution</h1>
                    <h1 className={`${plusjakartasans.className} text-gray-500`}>Trust scores, badges, solved requests, and rankings help the community recognize meaningful support.</h1>
                </div>
            </div>
        </div>
    )
}

export default Struggling_Alone
