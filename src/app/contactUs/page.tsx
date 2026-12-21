import React from 'react'
import DevCard from '../_components/DevCard/DevCard';

export default function ContactUs() {
  return (
    <>
      <div className='container mx-auto my-6 h-full w-full rounded-lg border-2 border-gray-300 p-4 sm:my-12 sm:w-[80%] sm:p-6'>
        <h1 className='text-center text-xl font-bold text-navy sm:text-2xl'>Developer Contact Info</h1>
        <div className='grid grid-cols-1 items-stretch gap-4 py-5 sm:grid-cols-2 sm:gap-6 sm:py-8 lg:grid-cols-3'>
          <DevCard name ="ahmed" telephone="01062878292"   email="ahmed.tarek@gnmail.com"  role=" Dev "></DevCard>
          <DevCard name ="ahmed" telephone="01062878292"   email="ahmed.tarek@gnmail.com"  role=" Dev "></DevCard>
          <DevCard name ="ahmed" telephone="01062878292"   email="ahmed.tarek@gnmail.com"  role=" Dev "></DevCard>
        </div>
      </div>
    </>
  )
}
