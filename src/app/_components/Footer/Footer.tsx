"use client"
import Link from 'next/link'
import React from 'react'
import mascot from '../../../../public/gamol (Edited).png'
import Image from 'next/image';
import sportingLogo from '../../../../public/logo_transperant_bg_white.png'
import { useTheme } from '@/Context/ThemeContext';

export default function Footer() {
      const { active, toggle } = useTheme()
  
   function Gamol() {
    //API to call gamol for chat
    console.log("يا جمول الحقنا  ");
    
  }
  return (
    <>
      <footer style={{backgroundColor : active ? "#305333" :"#003366"}}  className='text-white bottom-0 right-0 left-0 p-4  '>
        <ul className=' flex items-center lg:text-lg md:text-sm justify-between   '>
          <li><Link href='/suggestions'>Propose Suggestions</Link></li>
          <li>
            <ul className='flex justify-center gap-10 items-center  '>
              <li><Link href=""><i className=" fa-brands fa-facebook text-white text-2xl"></i></Link></li>
              <li><Link href=""><i className=" fa-brands fa-instagram text-white text-2xl"></i></Link></li>
              <li><Link href=""><Image src={sportingLogo} alt='sporting_logo'width={70} height={70} /></Link></li>
            </ul>
          </li>
          <li> 
            <button className='relative overflow-visible cursor-pointer bg-white z-50 hidden'  onClick={() => { Gamol() }}>
              <div className='absolute w-18  right-[-2] bottom-15 rounded-full '>
              <Image src={mascot} alt='gamol' width={90} height={100} className=' border-2 rounded-full object-contain border-emerald-700 bg-white p-1.5 '></Image>
            </div>
            </button>
          </li>
        </ul>
      </footer>
    </>
  )
}
