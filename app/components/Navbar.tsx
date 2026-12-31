
'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 100)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navLinks = [
    ['Home', '/home'],
    ['About Us', '/about'],
    ['Courses', '/courses'],
    ['Training', '/summerTraining'],
    ['Resources', '/resources'],
    ['Our Placement', '/ourplacement'],
    ['Blog', '/blog'],
    ['Our Centers', '/center'],
    ['Become Instructor', '/becometnstructor'],
    ['Franchise', '/franchise'],
    ['Contact', '/contact'],
  ]

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 lg:px-10 xl:px-14 transition-all duration-500
      ${scrolled
        ? 'bg-white text-black shadow-lg'
        : 'bg-transparent text-white'
      }`}
    >
      {/* Logo */}
      <Link href="/" className="shrink-0">
        <Image
          src="/image/logo1.png"
          alt="logo"
          width={180}
          height={180}
          priority
          className="w-28 sm:w-32 lg:w-36 h-auto object-contain"
        />
      </Link>

      {/* Desktop Menu */}
      <div className="hidden xl:flex items-center gap-3 2xl:gap-5 font-medium text-sm 2xl:text-base">
        {navLinks.map(([name, link]) => (
          <Link
            key={link}
            href={link}
            className="whitespace-nowrap border-b-2 border-transparent hover:text-blue-600 hover:border-blue-500 transition-all duration-300"
          >
            {name}
          </Link>
        ))}
      </div>

      {/* Mobile / Tablet Button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="xl:hidden text-3xl p-2 cursor-pointer"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile / Tablet Menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 w-full max-h-[80vh] overflow-y-auto bg-white text-black flex flex-col gap-4 p-5 shadow-lg xl:hidden">
          {navLinks.map(([name, link]) => (
            <Link
              key={link}
              href={link}
              onClick={() => setMenuOpen(false)}
              className="hover:text-blue-600 transition-colors"
            >
              {name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}

export default Navbar
