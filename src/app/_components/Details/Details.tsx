import { Field, FieldDescription, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import React from 'react'
import StageCard from '../StageCard/StageCard';
import { tag } from '@/app/types/tag';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/Context/ThemeContext';

export default function Details() {
    const { active } = useTheme()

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
            <h2 className={`text-2xl font-semibold ps-2 ${active ? "text-green-900" : "text-navy"}`}>Target Stages</h2>
            <ToggleGroup variant="outline" type="multiple" className='flex flex-row flex-wrap lg:flex-col w-full' orientation="vertical">
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300 py-6 flex-1 min-w-35 lg:flex-none lg:w-full' value="Smurfs" aria-label="Toggle smurfs">
                <StageCard stage="Smurfs" ageGroup='7-9 ' />
              </ToggleGroupItem>
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300 py-6 flex-1 min-w-35 lg:flex-none lg:w-full' value="Cubs" aria-label="Toggle cubs">
                <StageCard stage="Cubs" ageGroup='9-12 ' />
              </ToggleGroupItem>
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300 py-6 flex-1 min-w-35 lg:flex-none lg:w-full' value="Scouts" aria-label="Toggle Scouts">
                <StageCard stage="Scouts" ageGroup='12-15' />
              </ToggleGroupItem>
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300 py-6 flex-1 min-w-35 lg:flex-none lg:w-full' value="Senior Scouts" aria-label="Toggle Senior Scouts">
                <StageCard stage="Senior Scouts" ageGroup='15-18 ' />
              </ToggleGroupItem>
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300 py-6 flex-1 min-w-35 lg:flex-none lg:w-full' value="Rovers" aria-label="Toggle Rovers">
                <StageCard stage="Rovers" ageGroup='18+' />
              </ToggleGroupItem>
              <ToggleGroupItem className='cursor-pointer data-[state=on]:bg-gray-300 py-6 flex-1 min-w-35 lg:flex-none lg:w-full' value="Leaders" aria-label="Toggle Leaders">
                <StageCard stage="Leaders" ageGroup='20+' />
              </ToggleGroupItem>
            </ToggleGroup>
          </div>
          <div className='flex flex-col gap-2  border  border-gray-300 rounded-2xl p-2'>

            <Field className='border-2 rounded-lg border-dashed border-gray-300 p-2'>
              <FieldLabel className={active ? "text-green-900" : "text-navy"} htmlFor="picture input-required">Cover Images</FieldLabel>
              <Input id="picture" type="file" className={active ? "text-green-900" : "text-navy"} />
              <FieldDescription className={active ? "text-green-900" : "text-navy"}>Select a picture to upload.</FieldDescription>
            </Field>
            <Field orientation="horizontal" className='border-2 rounded-lg border-dashed border-gray-300 p-2'>
              <Input className={`text-xs ${active ? "text-green-900" : "text-navy"}`} id="picture-caption" type="text" placeholder="Insert caption (optional)" />
            </Field>
          </div>
        </div>
        <div className='lg:col-span-5 gap-4 flex flex-col flex-1 min-w-0'>
          <div className=' border  border-gray-300 rounded-2xl p-2 '>
            <FieldGroup>
              <Field>
                <FieldLabel className={`text-xl sm:text-2xl ${active ? "text-green-900" : "text-navy"}`} htmlFor="fieldgroup-articleTitle">Article Title</FieldLabel>
                <Input className={active ? "text-green-900" : "text-navy"} id="fieldgroup-articleTitle" placeholder="Knots for Beginners" />
              </Field>
              <Field>
                <FieldLabel className={`text-xl sm:text-2xl ${active ? "text-green-900" : "text-navy"}`} htmlFor="fieldgroup-articleAuthor">Article Author</FieldLabel>
                <Input
                  className={active ? "text-green-900" : "text-navy"}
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
                <h2 className={`text-xl sm:text-2xl font-semibold ps-2 ${active ? "text-green-900" : "text-navy"}`}>Tags</h2>
                <Field orientation="horizontal" className='w-full sm:w-1/2 lg:w-[20%]'>
                  <Input className={active ? "text-green-900" : "text-navy"} type="search" placeholder="Search..." />
                  <Button style={{backgroundColor : active ? "#305333" :"#003366"}}><i className="fa-solid fa-magnifying-glass text-white"></i></Button>
                </Field>
              </div>

              <ToggleGroup type="multiple" className='flex-wrap justify-start'>
                {tags.map((tag: tag) => {
                  return <ToggleGroupItem className={`bg-white text-md m-2 p-2 ${active ? "border-green-800 text-green-900" : "border-navy text-navy"} border rounded-full `} value={tag.name} key={tag.id}>{tag.name}</ToggleGroupItem>
                })}
              </ToggleGroup>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}