import Image from 'next/image'
import React from 'react'
import userPic from '../../../public/profile.png'

export default function Dashboard() {
  //user data logic missing 
  return (
    <>
      <section className='container mx-auto flex w-full flex-col px-4 sm:w-[80%] sm:px-0 lg:w-[60%]'>
        <h1 className='mt-6 mb-6 text-center text-2xl font-bold text-blue-950'>Profile Page</h1>
        <div className='my-4 flex flex-col gap-5 sm:my-8 sm:gap-8'>
          <div className='flex flex-col gap-4 rounded-xl border-2 border-gray-300 p-4 shadow-lg sm:flex-row sm:items-center sm:justify-between sm:border-4 sm:p-6'>
          <div className='min-w-0 flex-1'>
            <h2 className='mt-2 mb-4 text-center text-xl font-bold text-blue-950 sm:mt-6 sm:mb-6'>Personal Info:</h2>
            <div>
              <ul className='grid grid-cols-1 gap-1 sm:grid-cols-2 sm:gap-3'>
                <li className='p-2 sm:py-4'>ID:</li>
                <li className='p-2 sm:py-4'>Name:</li>
                <li className='p-2 sm:py-4'>Role:</li>
                <li className='p-2 sm:py-4'>Rank:</li>
              </ul>
            </div>
          </div>
          <div className='flex shrink-0 items-center justify-center'>
            <Image src={userPic} alt="User Profile Picture" width={150} height={150} className='h-24 w-24 rounded-full object-contain sm:h-36 sm:w-36'></Image>
          </div>
        </div>
        <div className='rounded-xl border-2 border-gray-300 p-4 shadow-lg sm:border-4 sm:p-6'>
          <div>
            <h2 className='mt-2 mb-4 text-center text-xl font-bold text-blue-950 sm:mt-4 sm:mb-6 sm:text-left sm:ps-2'>Article Info:</h2>
            <ul className='grid grid-cols-1 items-start gap-1 sm:grid-cols-2 sm:gap-4'>
              <div>
                <li className='p-3 sm:p-4'>Articles Created:</li>
                <li className='p-3 sm:p-4'>Articles pending to be reviewed :</li>
              </div>
              <div>
                <li className='p-3 sm:p-4'>Articles Reviewed:</li>
                <li className='p-3 sm:p-4'>Articles reviewed &amp; accepted:</li>
              </div>
            </ul>
          </div>
        </div>
        </div>
      </section>
    </>
  )
}
