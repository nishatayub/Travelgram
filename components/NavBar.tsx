'use client';

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const NavBar = () => {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
  }, [pathname]);

  // Hide navbar on auth pages and after login
  const hideNavbar = pathname?.startsWith('/login') || 
                     pathname?.startsWith('/signup') || 
                     pathname?.startsWith('/onboarding') ||
                     pathname?.startsWith('/explore') ||
                     pathname?.startsWith('/profile') ||
                     isLoggedIn;

  if (hideNavbar) return null;

  return (
    <nav className="flex items-center justify-between px-8 md:px-16 py-6 bg-[#E8E6E1]">
      {/* Logo/Brand */}
      <div className="text-2xl md:text-3xl font-bold tracking-tight text-[#2c2c2c]">
        TravelGram
      </div>

      {/* Menu */}
      <div className="flex items-center gap-6">
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-[#2c2c2c]">
          <li>
            <Link href="/" className="hover:opacity-60 transition-opacity">
              HOME
            </Link>
          </li>
          <li>
            <Link href="#about" className="hover:opacity-60 transition-opacity">
              ABOUT
            </Link>
          </li>
          <li>
            <Link href="#features" className="hover:opacity-60 transition-opacity">
              FEATURES
            </Link>
          </li>
          <li>
            <Link href="#posts" className="hover:opacity-60 transition-opacity">
              EXPLORE
            </Link>
          </li>
        </ul>
        
        {/* Auth Buttons */}
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-[#2c2c2c] hover:opacity-60 transition-opacity"
          >
            LOG IN
          </Link>
          <Link
            href="/signup"
            className="bg-[#3b604a] text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-[#2d4a39] transition-colors"
          >
            SIGN UP
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
