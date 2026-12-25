import { useTheme } from '@/Context/ThemeContext';
import React from 'react'
import ReactMarkdown from 'react-markdown';
import remarkGfm from "remark-gfm";

export default function Review({ text}: { text: string  }) {
      const { active, toggle } = useTheme()

  const checkpoints: { name: string; id: number }[] = [
    { name: "No summary", id: 1 },
    { name: "No summary", id: 2 },
    { name: "No summary", id: 3 }
  ]
  return (
    <>
      <div className=' container p-2 flex gap-3 w-full h-full'>
        <div className=' border-gray-500 border rounded-2xl p-3 w-full h-full'>
          <h2 className='  text-2xl pb-2'>Preview</h2>
          <div className='border-gray-500 border rounded-2xl p-3 prose max-w-none prose-th:border prose-td:border prose-th:border-gray-300 prose-td:border-gray-300 prose-th:px-3 prose-td:px-3 prose-table:border-collapse'>
            <ReactMarkdown remarkPlugins={[remarkGfm]} >{text}</ReactMarkdown>
          </div>
        </div>
        <div className='border-gray-500 border rounded-2xl p-2 w-full h-full'>
          <h4>Pre-publish Check list</h4>
          <ul className='p-2 flex flex-col gap-2'>
            {checkpoints.map((checkpoint) => (
              <li key={checkpoint.id} className={`${active ? "bg-green-200" : "bg-blue-200"} rounded-2xl text-black p-3 text-lg `}>{checkpoint.name}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
