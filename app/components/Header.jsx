import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react'
import { plusjakartasans, spacegrotesk } from '../layout';

const Header = () => {


    const HeaderTitle = [
        {
            title: 'Home',
            href: '/',
        },
        {
            title: 'Explore',
            href: '/explore',
        },
        {
            title: 'Features',
            href: '/features',
        },
        {
            title: 'Leaderboard',
            href: '/leaderboard',
        },
        {   
            title: 'AI Center',
            href: '/ai-center',
        },
    ];
    return (
        <div className='fixed top-0 w-full bg-[#f4efe4be] shadow-2xs '>
           <div className='flex items-center justify-between px-4 sm:px-12 py-5 w-full'>
           <div className='flex items-center gap-2'>
                <h1 className={`${spacegrotesk.cl} font-bold  px-4 py-2.5 rounded-xl text-white bg-linear-to-br from-teal-700 to-teal-400`}>H</h1>
                <h1 className='font-bold text-md'>HelpHun AI</h1>
            </div>
            <div className='max-md:hidden flex items-center gap-7'>
                {HeaderTitle.map((items, idx) => {
                    return (
                        <div key={idx}  className=''>
                            <Link className={`${plusjakartasans.className}  ${idx === 0 ?  "text-[#1E6762] bg-[#DAE2D8]" : "text-gray-500" } hover:bg-[#DAE2D8] hover:text-[#1E6762    ] `} href={items.href}><h1>{items.title}</h1></Link>
                        </div>
                    )
                })}

            </div>
            <div className='max-md:hidden flex items-center gap-2'>
                <Button  variant='outline' className={`${plusjakartasans.className} text-gray-500 rounded-2xl p-3 text-md`}>Live community signials</Button>
                <Button className={`${plusjakartasans.className} bg-linear-to-br from-teal-700 to-teal-400  px-5 py-6 rounded-full font-bold text-md`}>Join the Platform</Button>
            </div>
            <h1 className={`${spacegrotesk.className} md:hidden`}>Menu</h1>
           </div>
        </div>
    )
}

export default Header
