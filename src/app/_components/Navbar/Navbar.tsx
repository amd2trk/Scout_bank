"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import logo1 from "../../../../public/seaScoutsFlag-preview.png"
import logo2 from "../../../../public/GirlGuideFlag-preview.png"
import {
    NativeSelect,
    NativeSelectOption,
} from "@/components/ui/native-select"
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { useTheme } from '@/Context/ThemeContext'

export default function Navbar() {
    const { active, toggle } = useTheme()
    const [lang, setLang] = useState("English")

/*     function translatePage(lang: string) {

        //call on translate API
    } */
        
     

    return (
        <>
            <nav style={{backgroundColor : active ? "#305333" :"#003366"}} className=' text-white sticky top-0 right-0 left-0 p-4 lg:text-lg md:text-sm z-50'>
                <div className='list-none hidden lg:flex justify-between desktop '>
                    <ul className='flex gap-4 items-center'>
                        <li><Link href=""><Image src={active ? logo2 : logo1} alt='scout bank logo' width={50} height={50} onClick={toggle}></Image></Link></li>
                        <li><Link href="/" className="font-bold" >The Scout Bank</Link></li>
                        <li><Link href="/">Home</Link></li>
                        <li><Link href="/about">About us</Link></li>
                        <li><Link href="/resources">Browse</Link> </li>

                    </ul>
                    <ul className='flex gap-4 items-center'>
                        <li><Link href="/register">Register</Link> </li>
                        <li><Link href="/login">Login</Link> </li>
                        <li><Link href="/dashboard">Dashboard</Link> </li>
                        <li> <NativeSelect value={lang} onChange={(e) => {
                            setLang(e.target.value)
                            console.log(e.target.value)
                        }}>
                            <NativeSelectOption className='font-semibold text-lg' value="">Translate to </NativeSelectOption>
                            <NativeSelectOption className='font-semibold text-lg' value="Arabic">Arabic</NativeSelectOption>
                            <NativeSelectOption className='font-semibold text-lg' value="English">English</NativeSelectOption>
                        </NativeSelect></li>
                        <li><Link href="/contactUs">Contact Us</Link></li>
                        <li  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-white shadow-md transition hover:bg-amber-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><Link href="/articleCreate">Article Create/Edit</Link></li>
                    </ul>
                </div>
                <div className='lg:hidden relative flex justify-between mobile md:flex-col'>
                    <div className='flex items-center gap-4 '>
                        <Link href=""><Image src={active ? logo2 : logo1} alt='scout bank logo' width={50} height={50} onClick={toggle}></Image></Link>
                        <Link href="/" className="font-bold md:hidden">The Scout Bank</Link>
                    </div>
                    <div className='absolute right-3'>
                        <NavigationMenu>
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger><i className="fa-solid fa-bars "></i></NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <div className='p-1'>
                                            <NavigationMenuLink href="/">Home</NavigationMenuLink>
                                        <NavigationMenuLink href="/about">About us</NavigationMenuLink>
                                        <NavigationMenuLink href="/resources">Browse</NavigationMenuLink>
                                        <NavigationMenuLink href='/register'>Register</NavigationMenuLink>
                                        <NavigationMenuLink href='/login'>Login</NavigationMenuLink>
                                        <NavigationMenuLink href='/dashboard'>Dasboard</NavigationMenuLink>
                                        <NavigationMenuLink href='/contactUs'>Contact Us</NavigationMenuLink>
                                        <NativeSelect value={lang} onChange={(e) => {
                                            setLang(e.target.value)
                                            console.log(e.target.value)
                                        }}>
                                        <NativeSelectOption value="">Translate to </NativeSelectOption>
                                        <NativeSelectOption value="Arabic">Arabic</NativeSelectOption>
                                        <NativeSelectOption value="English">English</NativeSelectOption>
                                    </NativeSelect>
                                    <NavigationMenuLink href='/articleCreate'  className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-5 py-2.5 font-semibold text-white shadow-md transition hover:bg-amber-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Article Create/Edit</NavigationMenuLink>
                                        </div>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
            </div>
        </nav >
        </>
    )
}
/* direct user to dasboard and display loading and using his id to fill his boxes */
