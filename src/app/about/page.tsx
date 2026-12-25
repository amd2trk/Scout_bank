import Image from 'next/image'
import React from 'react'
import logo from '../../../public/logo_transperant_bg.png'

export default function About() {
  return (
    <>
    <section className='container w-[80%]  mx-auto flex flex-col mt-4 mb-4 gap-4'>
      <h1 className='text-4xl text-blue-950 font-bold text-center '>About us</h1>
      <Image src={logo} alt="sporting logo" height={350} width={350} className='  self-center'></Image>
      <p className='text-2xl text-center'>Founded in 2003, our scout group has been dedicated to empowering young people to make a positive difference in their communities and the world. Through outdoor adventures, skill building activities, and community service, we help youth develop into confident, responsible, and caring insectioniduals.</p>

    </section>
    </>
  )
}
