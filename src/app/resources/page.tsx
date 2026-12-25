"use client"
import { useEffect, useState } from "react"
import { FallbackArticle } from "@/app/_components/FallbackArticle/FallbackArticle"
import { Checkbox } from "@/components/ui/checkbox"
import { SearchIcon } from "lucide-react"
import ContentCard from '../_components/ContentCard/ContentCard';
import {
  Field,
  FieldContent,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { StaticImageData } from "next/image"

type Article = {
  id: string | number
  name: string
  date: string
  tags: string[] | string
  image: StaticImageData
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "")
const API_URL = API_BASE_URL ? `${API_BASE_URL}/articles` : null

const FALLBACK_ARTICLES: Article[] = [{
  id: "fallback-teepee-fire",
  name: FallbackArticle.title,
  date: "Featured",
  tags: FallbackArticle.tags,
  image: FallbackArticle.image1
}]

export default function Browse() {
  const sortlist = [1, 2]
  const [articles, setArticles] = useState<Article[]>(API_URL ? [] : FALLBACK_ARTICLES)
  const [loading, setLoading] = useState(Boolean(API_URL))
  const [usingFallback, setUsingFallback] = useState(!API_URL)

  useEffect(() => {
    const apiUrl = API_URL ?? ""
    if (!apiUrl) return

    const controller = new AbortController()
    let active = true
    const timeout = setTimeout(() => controller.abort(), 5000)

    async function loadArticles() {
      try {
        const res = await fetch(apiUrl, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data: unknown = await res.json()
        if (!Array.isArray(data)) throw new Error("Expected an array")
        if (active) setArticles(data as Article[])
      } catch {
        if (!active) return
        setArticles(FALLBACK_ARTICLES)
        setUsingFallback(true)
      } finally {
        clearTimeout(timeout)
        if (active) setLoading(false)
      }
    }

    loadArticles()

    return () => {
      active = false
      clearTimeout(timeout)
      controller.abort()
    }
  }, [])

  return (
    <>
      <section className=' flex flex-col'>
        <div className='grid grid-cols-2 mb-6 container mx-auto w-[80%]'>
          <div>
            <h1 className='text-4xl text-blue-950 font-bold  mt-6 mb-6 '>The Scout Bank</h1>
            <span className='text-gray-400 text-sm'>Your source for all of the scouting information you will ever need</span>
            <div className='mt-4'>
              <Field className="max-w-sm shadow-xl">
                <InputGroup className='border-blue-950 rounded-full'>
                  <InputGroupInput className='placeholder:text-blue-950 active:bg-none' id="inline-start-input" placeholder="Search..." />
                  <InputGroupAddon align="inline-start">
                    <SearchIcon className="text-muted-foreground  " />
                  </InputGroupAddon>
                </InputGroup>
              </Field>
            </div>
          </div>
        </div>
        <div className='flex border-t-2 border-t-gray-300'>
          <div className='p-5'>
            <h3 className='text-2xl text-blue-950 font-bold text-center mt-6 mb-6'> Filters:</h3>
            <div>
              <hr />
              <div>
                <h4 className='text-2xl text-blue-950 font-bold text-center mt-6 mb-6'>Leadership Topics:</h4>
                <FieldGroup className="max-w-sm">
                  <Field orientation="horizontal">
                    <Checkbox
                      id="terms-checkbox-2"
                      name="terms-checkbox-2"
                    />
                    <FieldContent>
                      <FieldLabel htmlFor="terms-checkbox-2">
                        {sortlist}
                      </FieldLabel>
                    </FieldContent>
                  </Field>
                  <FieldLabel>
                  </FieldLabel>
                </FieldGroup>
              </div>
            </div>
          </div>
          <div className='  border-s-4 border-gray-300 w-full '>
            {usingFallback && (
              <p role="status" className='text-sm text-gray-500 text-center mt-4'>
                Couldn&apos;t reach the server. Showing sample articles.
              </p>
            )}
            {loading ? (
              <p className='text-gray-500 text-center my-10'>Loading articles...</p>
            ) : articles.length === 0 ? (
              <p className='text-gray-500 text-center my-10'>No articles yet.</p>
            ) : (
              <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-4 mb-10 mt-10'>
                {articles.map((article) => (
                  <ContentCard key={article.id} title={article.name} date={article.date} tags={article.tags} stock={article.image}></ContentCard>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}