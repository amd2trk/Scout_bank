"use client"
import { useTheme } from '@/Context/ThemeContext'
import React from 'react'

export default function Login() {
      const { active } = useTheme()

  return (
    <>
      <div className='container mx-auto my-6 flex w-full flex-1 flex-col px-4 sm:my-12 sm:w-[80%] sm:p-2'>
              <h1 className='text-center text-3xl font-bold   sm:text-4xl'>Login</h1>
              <form className='mx-auto flex w-full max-w-md flex-col items-stretch gap-5 p-2 sm:gap-6 sm:p-5'>
                <div className='w-full'>
                  <label htmlFor="email" className='text-lg '>Enter your email:</label>
                <input type="email" name='email' id='email' required className='mt-2 w-full rounded-2xl border-2 border-gray-400 px-3 py-2'/>
                </div>
                <div className='w-full'>
                  <label htmlFor="password" className='text-lg '>Enter your password:</label>
                <input type="password" name='password' id='password' required className='mt-2 w-full rounded-2xl border-2 border-gray-400 px-3 py-2'/>
                </div>
                <button type="submit" className= {` m-0 w-full rounded-full ${active ? "bg-green-700" : "bg-navy"} px-4 py-3 text-lg text-white dark:bg-blue-950 dark:text-blue-300 sm:w-auto sm:self-center `}>Login</button>
              </form>
      </div>
    </>
  )
}
