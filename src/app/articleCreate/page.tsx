'use client'
import React, { useState } from 'react'
import Content from '../_components/Content/Content';
import Review from '../_components/Review/Review';
import Publish from '../_components/Publish/Publish';
import Details from '../_components/Details/Details';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/Context/ThemeContext';

export default function ArticleCreate() {
    const { active } = useTheme()

  const [text, setText] = useState('')
  const [tab, setTab] = useState('Details')
  const routes : string[] = ['Details','Content','Review','Publish'] 
  return (
    <>
      <div className='flex flex-col h-full w-full'>
        <div className='border-b border-gray-600 h-[30%] w-full '>
          <div className='m-4 flex flex-col gap-5'>
            <ul className='flex gap-4 list-none'>
              <li>  <Button  className={` ${active ? " hover:bg-green-700" : " hover:bg-navy"} hover:text-white! bg-white   border border-gray-300  rounded-lg `}> Create a new Article</Button></li>
              <li>  <Button  className={` ${active ? " hover:bg-green-700" : " hover:bg-navy"} hover:text-white! bg-white   border border-gray-300  rounded-lg `}> Edit Article</Button></li>
            </ul>
            <ul className='flex gap-4 list-none '>
              {routes.map((route) => {

                return (
                  <li key={route}>
                    <button className={tab === route ?  ` cursor-pointer text-white ${active ? "bg-green-700" : "bg-navy"}  px-1   rounded-md ${active ? "decoration-green-800" : "decoration-navy"} decoration-1  ` : `cursor-pointer    rounded-md ${active ? "decoration-green-800" : "decoration-navy"} decoration-1 `}
                       onClick={()=>{setTab(route)}}>
                        {route}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>   
        <div className='w-full h-full p-2'>
          {tab === 'Review' && <Review text={text}></Review>}
          {tab === 'Content' && <Content text={text} setText={setText}></Content>}
          {tab === 'Publish' && <Publish></Publish>}
          {tab === 'Details' && <Details></Details>}
        </div>
        </div>
      </>
      )
}
