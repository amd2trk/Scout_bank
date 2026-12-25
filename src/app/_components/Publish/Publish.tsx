"use client"
import { Field, FieldLabel } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { useTheme } from '@/Context/ThemeContext';
import React from 'react'

export default function Publish() {
      const { active, toggle } = useTheme()

  const checkpoints: { name: string; id: number }[] = [
    { name: "No summary", id: 1 },
    { name: "No summary", id: 2 },
    { name: "No summary", id: 3 }
  ]
  return (
    <>
      <div className='grid grid-cols-3 gap-4 p-4'>
        <div className='col-span-2  border-gray-500 border rounded-2xl p-3'>
          <h1 className='  text-2xl pb-2'>Summary</h1>
          <div className='border-gray-500 border rounded-2xl p-3 prose max-w-none prose-th:border prose-td:border prose-th:border-gray-300 prose-td:border-gray-300 prose-th:px-3 prose-td:px-3 prose-table:border-collapse'>
            <form>
              <Field>
              <FieldLabel htmlFor="article-summary"></FieldLabel>
              <Textarea id="article-summary" placeholder="Type your summary here."  />
            </Field>
            </form>
          </div>
        </div>
        <div className='col-span-1 flex flex-col gap-3'>
          <div className='border-gray-500 border rounded-2xl p-2 w-full h-full justify-center items-center '>
            <h4>Publish Options</h4>
            <ul className='p-2 flex flex-col gap-2'>
              {checkpoints.map((checkpoint) => (
                <li key={checkpoint.id} className={`${active ? "bg-green-200" : "bg-blue-200"} rounded-2xl text-black p-3 text-lg`}>{checkpoint.name}</li>
              ))}
            </ul>
            <button style={{backgroundColor : active ? "#305333" :"#003366"}} className='text-white p-2 border border-navy rounded-full '>Submit for review</button>
          </div>
          <div className='border-gray-500 border rounded-2xl p-2 w-full h-full'>
            <h4>Progress</h4>
            <ul className='p-2 flex flex-col gap-2'>
              {checkpoints.map((checkpoint) => (
                <li key={checkpoint.id} className={`${active ? "bg-green-200" : "bg-blue-200"} rounded-2xl text-black p-3 text-lg`}>{checkpoint.name}</li>
              ))}
            </ul>
          </div>
          <div className='border-gray-500 border rounded-2xl p-2 w-full h-full'>
            <h4>Reviewer Comments</h4>
            <ul className='p-2 flex flex-col gap-2'>
              {checkpoints.map((checkpoint) => (
                <li key={checkpoint.id} className={`${active ? "bg-green-200" : "bg-blue-200"} rounded-2xl text-black p-3 text-lg`}>{checkpoint.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}
