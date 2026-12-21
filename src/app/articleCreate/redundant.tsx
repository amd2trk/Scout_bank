`'use client'

import React from 'react'
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Layout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <>
            <div className='flex flex-col h-full w-full'>
                <div className='border-b border-gray-600 h-[30%] w-full '>
                    <div className='m-4 flex flex-col gap-5'>
                        <ul className='flex gap-4 list-none'>
                            <li><Button className='bg-white text-navy border border-gray-300  rounded-lg hover:bg-none'> Create a new Article</Button></li>
                            <li><Button className='bg-white text-navy border border-gray-300  rounded-lg hover:bg-none'> Edit Article</Button></li>
                        </ul>
                        <ul className='flex gap-4 list-none '>
                            {routes.map((route) => {
                                const isActive = pathname === route.link;

                                return (
                                    <li key={route.link}>
                                        <Link
                                            href={route.link}
                                            aria-current={isActive ? 'page' : undefined}
                                            className={isActive
                                                ? ' underline-animation underline rounded-md decoration-navy decoration-1 '
                                                : ' underline-animation rounded-md '}
                                        >
                                            {route.label}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
                <div className='p-3'>
                    {children}
                </div>
            </div>
        </>
    )
}`
