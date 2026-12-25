"use client"
import { useTheme } from '@/Context/ThemeContext'
import React from 'react'

export default function Loading() {
      const { active } = useTheme()

  return (
    <div className='flex justify-center items-center h-screen w-screen'>
      <span className={`loader ${active ? "text-green-900" : "text-navy"} `}></span>
    </div>
  )
}
