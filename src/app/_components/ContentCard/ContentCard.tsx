import React from 'react'
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import Image, { StaticImageData } from 'next/image'
import Tag from '../Tag/Tag'
import Link from 'next/link'
import { useTheme } from '@/Context/ThemeContext'

export default function ContentCard({ id = 1, title, date, tags , stock }: { id?: number | string; title: string; date: string; tags: string[] | string ; stock:StaticImageData}) {
  const { active } = useTheme()
  const cardTags = Array.isArray(tags) ? tags : [tags]

  return (
    <>
      <Link href={`/resources/${id}`}>
        <Card className="relative mx-auto w-[80%] pt-0">
        <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
        <Image src={stock} alt="Event cover" className="relative z-20 aspect-video w-full object-cover " width={150} height={150}/>
        <CardHeader>
          <CardAction>
            <Badge variant="secondary" className='text-md'>{date}</Badge>
          </CardAction>
          <CardTitle className={` ${active ? "text-green-900" : "text-navy"} font-bold text-2xl`}>{title}</CardTitle>
        </CardHeader>
        <CardFooter>
           <div className='grid grid-cols-2 lg:grid-cols-3 gap-3 p-2 mx-auto'>
              {cardTags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
           </div>
        </CardFooter>
      </Card>
      </Link>
    </>
  )
}
