'use client'
import { useState,useEffect } from 'react'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
  const handleScroll = () => {
    setScrolled(window.scrollY >= 50);
  };

  handleScroll();

  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);
  return (
    <nav className={`flex justify-between items-center px-4 sm:px-6 md:px-10 lg:px-16 w-full transition-all duration-500 z-100 fixed ${scrolled ==true ? "bg-white text-black shadow-lg":"bg-transparent text-white"} `}>
      <Link href="/" className="w-auto h-23 overflow-hidden">
      <Image src="/image/logo1.png" alt="logo" width={180} height={180}  className='cursor-pointe object-cover h-23'/>
      </Link>
      <div className='min-[1300px]:flex hidden  justify-between items-center gap-5 font-medium'>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/home">Home</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/about">About Us</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/courses">Courses</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/summerTraining">Training</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/resources">Resources</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/ourplacement">Our Placement</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/blog">Blog</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/center">Our Centers</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/becometnstructor">Become Instructor</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/franchise">Franchise</Link>
        <Link className='cursor-pointer hover:text-blue-700 border-b-2 border-transparent hover:border-blue-500' href="/contact">Contact</Link>
      </div>
      <button
     onClick={() => setMenuOpen(!menuOpen)}
     className="min-[1300px]:hidden text-2xl"
      >
      {menuOpen ? "✕" : "☰"}
      </button>
      {menuOpen && (
       <div className="absolute top-full left-0 w-full bg-white text-black flex flex-col gap-4 p-5 min-[1300]::hidden shadow-lg">
    <Link href="/home">Home</Link>
    <Link href="/about">About Us</Link>
    <Link href="/courses">Courses</Link>
    <Link href="/summerTraining">Training</Link>
    <Link href="/resources">Resources</Link>
    <Link href="/ourplacement">Our Placement</Link>
    <Link href="/blog">Blog</Link>
    <Link href="/center">Our Centers</Link>
    <Link href="/becometnstructor">Become Instructor</Link>
    <Link href="/franchise">Franchise</Link>
    <Link href="/contact">Contact</Link>
  </div>
)}
      </nav>
  )
}

export default Navbar
