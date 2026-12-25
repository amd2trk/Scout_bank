import { useTheme } from '@/Context/ThemeContext'
import React from 'react'

export default function StageCard({stage, ageGroup} : {stage : string, ageGroup: string}) {
  const { active } = useTheme()

  return (
    <>
      <div>
        <i className={`fa-solid fa-circle text-xl ${active ? "text-green-900" : "text-navy"}`}></i>
      </div>
      <div className='flex flex-col'>
        <p className={`text-lg ${active ? "text-green-900" : "text-navy"}`}>{stage}</p>
        <p className={active ? "text-green-900" : "text-navy"}>{ageGroup} year olds</p>
      </div>
    </>
  )
}
