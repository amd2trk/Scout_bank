import React from 'react'
import {
    Card,
    CardDescription,
    CardHeader,
} from "@/components/ui/card"
import stock from '../../../../public/profile.png'
import Image from 'next/image'


export default function DevCard({name,telephone, email , role} : {name : string ,telephone : string, email : string , role : string}) {
    return (
        <>
            <Card className="relative mx-auto w-full max-w-sm border border-gray-300 p-4">
                <div className="absolute inset-0 z-30 " />
                <Image src={stock} alt="Event cover" className="relative z-20 brightness-60 grayscale rounded-full w-fit mx-auto dark:brightness-40 object-center " width={120} height={120} />
                <CardHeader>
                    <CardDescription>
                        <ul className='text-black '>
                            <li className='m-1'>Name :{name}</li>
                            <li className='m-1'>Telephone : {telephone} </li>
                            <li className='m-1'>Email : {email}</li>
                            <li className='m-1'>Role :{role}</li>
                        </ul>
                    </CardDescription>
                </CardHeader>
            </Card>
        </>
    )
}
