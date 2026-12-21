import Tag from '@/app/_components/Tag/Tag'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import userPic1 from '../../../../public/teepee_fire.png'
import userPic2 from '../../../../public/teepeeFireLayout.png'
import { Article, Block, FallbackArticle } from '@/app/_components/FallbackArticle/FallbackArticle'

async function getArticle(id: number): Promise<Article | null> {
  try {
    const res = await fetch(`${process.env.API_URL}/resources/${id}`, { cache: 'no-store' })
    if (!res.ok) return null
    const data = await res.json()
    return data?.title ? (data as Article) : null
  } catch {
    return null // API down / env missing → fallback
  }
}

function Content({ blocks, dir }: { blocks: Block[]; dir: 'rtl' | 'ltr' }) {
  return (
    <div dir={dir} className='flex flex-col gap-4'>
      {blocks.map((b) => (
        <section key={b.heading}>
          <h2 className='text-blue-950 font-bold text-xl mb-2'>{b.heading}</h2>
          {b.paragraphs?.map((p, i) => (
            <p key={i} className='mb-3'>{p}</p>
          ))}
          {b.steps && (
            <ol className='list-decimal ps-6 pe-6 flex flex-col gap-2'>
              {b.steps.map((s) => (
                <li key={s.label}>
                  <strong>{s.label}:</strong> {s.text}
                </li>
              ))}
            </ol>
          )}
        </section>
      ))}
    </div>
  )
}

export default async function page() {
  const id: number = 1
  const article = (await getArticle(id)) ?? FallbackArticle

  return (
    <>
      <section className='container mx-auto w-[80%] flex gap-10 mt-6 mb-6'>
        {/* <aside> ... unchanged ... */}

        <main className='flex flex-col gap-6 flex-1 main'>
          <div className='shadow-2xl border-4 border-gray-300 rounded-2xl overflow-hidden flex-col flex-1 pt-4 pb-4 w-full'>
            <div className='flex flex-row justify-between ps-4 pe-4'>
              <h1 className='text-blue-950 p-4 text-4xl font-bold text-center mt-1 mb-1'>{article.title}</h1>
              <ul className='grid grid-cols-2'>
                {article.tags.map((t) => (
                  <li key={t} className='p-0.5'><Tag>{t}</Tag></li>
                ))}
              </ul>
            </div>

            <div className='mt-2 mb-2'>
              <Image src={userPic1} alt='cover pic' width={100} height={50} className='object-center w-full h-28' />
            </div>

            <div className='grid grid-cols-1 md:grid-cols-8 gap-4 p-4'>
              <div className='md:col-span-5 flex flex-col gap-6'>
                {/*<Content blocks={article.ar} dir='rtl' />*/}
                <hr />
                <Content blocks={article.en} dir='ltr' />
              </div>

              <div className='md:col-span-3'>
                <figure className='flex justify-center flex-col items-center'>
                  <Image src={userPic2} alt='Teepee Fire Fuel Layout' className='object-cover aspect-square w-[60%]' />
                  <figcaption>Teepee Fire Fuel Layout</figcaption>
                </figure>
                {article.videoId && (
                  <iframe
                    className='w-full aspect-video mt-4'
                    src={`https://www.youtube.com/embed/${article.videoId}`}
                    title='YouTube video player'
                    allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share'
                    referrerPolicy='strict-origin-when-cross-origin'
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </div>

          <div className='shadow-2xl border-4 border-gray-300 rounded-2xl overflow-hidden p-4 w-full'>
            <h3 className='text-blue-950 font-bold mt-1 mb-1 text-2xl'>Related Resources and references</h3>
            <ul className='list-disc ps-6'>
              {article.related.map((r) => (
                <li key={r.href} className='text-blue-950 m-1'>
                  <Link href={r.href}>{r.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </section>
    </>
  )
}