import React from 'react'

export default function StageCard({stage, ageGroup} : {stage : string, ageGroup: string}) {
  return (
    <>
      <div >
        <i className="fa-solid fa-circle text-navy text-xl "></i>
      </div>
      <div className='flex flex-col'>
        <p className='text-lg '>{stage}</p>
        <p>{ageGroup} year olds</p>
      </div>
    </>
  )
}
