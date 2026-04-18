import React from 'react'
import Header from './components/Header'
import Home_Content from './components/Home-Content'
import Struggling_Alone from './components/Struggling-alone'
import Featured_Requests from './components/Featured-requests'

const Home_Page = () => {


  return (
    <div className='w-full min-h-screen bg-linear-to-r from-[#DFE7D9] to-[#F3E5CF] '>
      <Header />
      <div className='px-4 sm:px-12 w-full' >
        <Home_Content />
        <Struggling_Alone />
        <Featured_Requests />
      </div>

    </div>
  )
}

export default Home_Page