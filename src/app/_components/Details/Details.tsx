import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import React from 'react'
import StageCard from '../StageCard/StageCard';
import { tag } from '@/app/types/tag';
import { Button } from '@/components/ui/button';

export default function Details() {
  const tags: tag[] = [
    {
      name: "knots",
      id: 1
    }
  ]
  //onSubmit={console.log("boom")}
  return (
    <>
      <form className='grid grid-cols-1 lg:grid-cols-6 gap-4' >
        <div className='lg:col-span-1 grid gap-2 grid-cols-1 md:grid-cols-2 lg:grid-cols-1 items-start'>
          <div className='flex flex-col items-start justify-start gap-2 border  border-gray-300 rounded-2xl p-2'>
            <h2 className='text-navy text-2xl font-semibold ps-2 '>Target Stages</h2>
            <ToggleGroup variant="outline" type="multiple" className='flex flex-row flex-wrap lg:flex-col w-full' orientation="vertical">
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300  py-6 flex-1 min-w-[140px] lg:flex-none lg:w-full' value="Smurfs" aria-label="Toggle smurfs">
                <StageCard stage="Smurfs" ageGroup='7-9 ' />
              </ToggleGroupItem>
              <ToggleGroupItem className=' cursor-pointer data-[state=on]:bg-gray-300  py-6 flex-1 min-w-[140px] lg:flex-none lg:w-full' value="Cubs" aria-label="Toggle cubs">
                <StageCard stage="Cubs" ageGroup='9-12 ' />
              </ToggleGroupItem>
              <ToggleGroupItem className=' cursor-pointer data-[state=on]:bg-gray-300  py-6 flex-1 min-w-[140px] lg:flex-none lg:w-full' value="Scouts" aria-label="Toggle Scouts">
                <StageCard stage="Scouts" ageGroup='12-15' />
              </ToggleGroupItem>
              <ToggleGroupItem className=' cursor-pointer data-[state=on]:bg-gray-300  py-6 flex-1 min-w-[140px] lg:flex-none lg:w-full' value="Senior Scouts" aria-label="Toggle Senior Scouts">
                <StageCard stage="Senior Scouts" ageGroup='15-18 ' />
              </ToggleGroupItem>
              <ToggleGroupItem className=' cursor-pointer  data-[state=on]:bg-gray-300 py-6 flex-1 min-w-[140px] lg:flex-none lg:w-full' value="Rovers" aria-label="Toggle Rovers">
                <StageCard stage="Rovers" ageGroup='18+' />
              </ToggleGroupItem>
              <ToggleGroupItem className=' cursor-pointer data-[state=on]:bg-gray-300  py-6 flex-1 min-w-[140px] lg:flex-none lg:w-full' value="Leaders" aria-label="Toggle Leaders">
                <StageCard stage="Leaders" ageGroup='20+' />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div className='flex flex-col gap-2  border  border-gray-300 rounded-2xl p-2'>

            <Field className='border-2 rounded-lg border-dashed border-gray-300 p-2'>
              <FieldLabel htmlFor="picture input-required">Cover Images</FieldLabel>
              <Input id="picture" type="file" />
              <FieldDescription>Select a picture to upload.</FieldDescription>
            </Field>
            <Field orientation="horizontal" className='border-2 rounded-lg border-dashed border-gray-300 p-2'>
              <Input className='text-xs' id="picture-caption" type="text" placeholder="Insert caption (optional)" />
            </Field>
          </div>
        </div>
        <div className='lg:col-span-5 gap-4 flex flex-col flex-1 min-w-0'>
          <div className=' border  border-gray-300 rounded-2xl p-2 '>
            <FieldGroup>
              <Field>
                <FieldLabel className='text-xl sm:text-2xl text-navy' htmlFor="fieldgroup-articleTitle">Article Title</FieldLabel>
                <Input id="fieldgroup-articleTitle" placeholder="Knots for Beginners" />
              </Field>
              <Field>
                <FieldLabel className='text-xl sm:text-2xl text-navy' htmlFor="fieldgroup-articleAuthor">Article Author</FieldLabel>
                <Input
                  id="fieldgroup-articleAuthor"
                  type="test"
                  placeholder="Ahmed Tarek"
                />
              </Field>
            </FieldGroup>
          </div>
          <div className=' border  border-gray-300 rounded-2xl p-2 flex-1'>
            <div className='flex flex-col'>
              <div className='flex flex-col sm:flex-row sm:items-center gap-3'>
                <h2 className='text-navy text-xl sm:text-2xl font-semibold ps-2'>Tags</h2>
                <Field orientation="horizontal" className='w-full sm:w-1/2 lg:w-[20%]'>
                  <Input type="search" placeholder="Search..." />
                  <Button className='bg-navy'><i className="fa-solid fa-magnifying-glass"></i></Button>
                </Field>
              </div>

              <ToggleGroup type="multiple" className='flex-wrap justify-start'>
                {tags.map((tag: tag) => {
                  return <ToggleGroupItem className='bg-white text-md text-navy dark:bg-blue-950 dark:text-blue-300 m-2 p-2 border-navy border rounded-full ' value={tag.name} key={tag.id}>{tag.name}</ToggleGroupItem>
                })}
              </ToggleGroup>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}