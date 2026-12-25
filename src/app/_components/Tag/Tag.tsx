"use client"
import { Badge } from '@/components/ui/badge'
import { useTheme } from '@/Context/ThemeContext'
import React from 'react'

export default function Tag({children} : {children:string}) {
      const { active, toggle } = useTheme()

  return (
    <>
      <Badge style={{backgroundColor : active ? "#305333" :"#003366"}}  className="text-sm text-white dark:bg-blue-950 dark:text-blue-300 m-2 p-2 "> <i className="fa-solid fa-circle text-white text-sm"></i>{children}</Badge>
    </>
  )
}
