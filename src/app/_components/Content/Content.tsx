'use client'
import { Button } from '@/components/ui/button'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover'
import React, { useEffect, useRef, useState } from 'react'
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { number } from 'zod'

export default function ArticleContent({ text, setText }: { text: string, setText: (t: string) => void }) {
  const [draft, setDraft] = useState(text)
  const [wordCount, setWordCount] = useState(0)
  const [sectionCount, setSectionCount] = useState(0)
  const [characterCount, setcharacterCount] = useState(0)
  const ref = useRef<HTMLTextAreaElement>(null)
  const [rows, setRows] = useState(3)
  const [cols, setCols] = useState(3)
  const [open, setOpen] = useState(false)

  function wrap(mark: (string)) {
    console.log(ref.current);
    const el = ref.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    console.log(start);
    console.log(end);
    let wrappedWord: string = ""
    wrappedWord = draft.slice(0, start) + mark + draft.slice(start, end) + mark + draft.slice(end)
    setDraft(wrappedWord)

  }
  function Begin(mark: (string | number)) {
    console.log(ref.current);
    const el = ref.current
    if (!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    console.log(start);
    console.log(end);
    let wrappedWord: string = ""
    if (typeof mark == "string") {
      wrappedWord = draft.slice(0, start) + mark + draft.slice(start, end) + draft.slice(end)
    } else {
      wrappedWord = draft.slice(0, start) + "\n" + '#'.repeat(mark) + draft.slice(start, end) + "\n" + draft.slice(end)
    }
    setDraft(wrappedWord)

  }
  function insertTable(rows:number , cols : number) {
    const el = ref.current
    if(!el) return
    const start = el.selectionStart
    const end = el.selectionEnd
    console.log(rows,cols);
    const line = (cell : string) => "|" + ` ${cell} |`.repeat(cols)
    const table = [
      line("head"),
      line("---"),
      ...Array(rows).fill(line(" write here "))
    ].join("\n")
    const before = draft.slice(0,start)
    const after = draft.slice(start,end)
    setDraft(before  + "\n\n" + table + "\n\n" + after)
    //const temp = draft +"\n" + "| head ".repeat(cols) + "|" + ("\n" + "| rows ".repeat(cols) + "|").repeat(rows);
    //setDraft(temp) 
  }
  function count() {
    setcharacterCount(draft.replace(/\s/g, '').length)
    setWordCount(draft.trim().split(/\s+/).length)
    if (characterCount < wordCount) {
      setWordCount(0)
    }
    setSectionCount((draft.match(/^#{1,6}\s/gm) ?? []).length)
  }
  /*useEffect(() => {
    console.log(text);

  }, [text]) */
  return (
    <>
      <form className='grid grid-cols-1 lg:grid-cols-4 p-2 gap-3'>
        <div className='lg:col-span-3 min-w-0 flex flex-col border-gray-500 border rounded-2xl '>
          <div className=' border-b-gray-500 border-b  '>
            <ul className='text-gray-600 text-sm list-image-none flex flex-wrap p-1'>
              <span className='font-semibold p-1'>Format:</span>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { wrap("**") }}>B Bold</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { wrap("*") }}>I Italic</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin("*") }}>Bullet list </button> </li>
              <li className='p-1'> 
                <Popover open={open} onOpenChange={setOpen}>
                  <PopoverTrigger asChild >
                    <button
                      type='button'
                      className='cursor-pointer'
                      onMouseDown={(e) => e.preventDefault()}>
                      Table
                    </button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64 max-w-[calc(100vw-2rem)]" align="start">
                    <PopoverHeader>
                      <PopoverTitle>Table size</PopoverTitle>
                      <PopoverDescription>Choose rows and columns.</PopoverDescription>
                    </PopoverHeader>
                    <FieldGroup className="gap-4">
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="rows" className="w-1/2">Rows</FieldLabel>
                        <Input id="rows" type="number" min={1} max={20} value={rows}
                          onChange={(e) => setRows(Math.max(1, +e.target.value || 1))} />
                      </Field>
                      <Field orientation="horizontal">
                        <FieldLabel htmlFor="cols" className="w-1/2">Columns</FieldLabel>
                        <Input id="cols" type="number" min={1} max={10} value={cols}
                          onChange={(e) => setCols(Math.max(1, +e.target.value || 1))} />
                      </Field>
                      <Button type="button" size="sm"
                        onClick={() => { insertTable(rows, cols); setOpen(false) }}>
                        Insert
                      </Button>
                    </FieldGroup>
                  </PopoverContent>
                </Popover>
              </li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin(1) }}>H1</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin(2) }}> H2</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin(3) }}> H3</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin(4) }}> H4</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin(5) }}> H5</button></li>
              <li className='p-1'> <button className='cursor-pointer' type='button' onMouseDown={(e) => e.preventDefault()} onClick={() => { Begin(6) }}> H6</button></li>
            </ul>
          </div>
          <textarea className='p-2 w-full min-h-64 lg:min-h-96 flex-1 resize-y outline-0 ' ref={ref} value={draft} onChange={(e) => setDraft(e.target.value)} onBlur={() => {
            setText(draft)
            count()
          }}></textarea>
        </div>
        <div className='lg:col-span-1 min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 items-start gap-3'>
          <div className='bg-blue-200 border border-gray-500 rounded-2xl p-2'>
            <h3>How to write?</h3>
            <div className='border border-gray-500 rounded-2xl p-3 ps-5'>
              <ul className='list-disc'>
                <li className='text-sm'>Use markdown headings with ## ex:  # Title </li>
                <li className='text-sm'> Select the word you will apply bold/italic/underline to </li>
                <li className='text-sm'>Include a safety notes section for outdoor activities.</li>
                <li className='text-sm'>List all equipment and materials at the top</li>
              </ul>
            </div>
          </div>
          <div className='border border-gray-500 p-2 rounded-2xl'>
            <h3>Stats</h3>
            <div className='border border-gray-500 p-2 rounded-2xl'>
              <ul >
                <li>Sections : {sectionCount}</li>
                <li>Words : {wordCount}</li>
                <li>Characters : {characterCount}</li>
              </ul>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}