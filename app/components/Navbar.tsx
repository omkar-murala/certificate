"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        
        {/* Logo */}
        <Link href="/">
          <h1 className="text-2xl font-bold text-[#4C6FFF] cursor-pointer">
            CertifyPro
          </h1>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link className="text-[#4A5568] hover:text-[#4C6FFF] transition" href="#">
            Features
          </Link>
          <Link className="text-[#4A5568] hover:text-[#4C6FFF] transition" href="#">
            Pricing
          </Link>
          <Link className="text-[#4A5568] hover:text-[#4C6FFF] transition" href="#">
            About
          </Link>

          <Link href="/login">
            <button className="px-5 py-2 rounded-full border border-[#4C6FFF] text-[#4C6FFF] hover:bg-[#4C6FFF] hover:text-white transition">
              Login
            </button>
          </Link>

          <Link href="/admin/login">
            <button className="px-5 py-2 rounded-full border border-[#A259FF] text-[#A259FF] hover:bg-[#A259FF] hover:text-white transition">
              Admin Login
            </button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#4C6FFF] focus:outline-none"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-6 py-6 space-y-4">
          <Link onClick={() => setOpen(false)} className="block text-[#4A5568] hover:text-[#4C6FFF]" href="#">
            Features
          </Link>
          <Link onClick={() => setOpen(false)} className="block text-[#4A5568] hover:text-[#4C6FFF]" href="#">
            Pricing
          </Link>
          <Link onClick={() => setOpen(false)} className="block text-[#4A5568] hover:text-[#4C6FFF]" href="#">
            About
          </Link>

          <Link href="/login" onClick={() => setOpen(false)}>
            <button className="w-full py-2 rounded-full border border-[#4C6FFF] text-[#4C6FFF] hover:bg-[#4C6FFF] hover:text-white transition">
              Login
            </button>
          </Link>

          <Link href="/admin/login" onClick={() => setOpen(false)}>
            <button className="w-full py-2 rounded-full border border-[#A259FF] text-[#A259FF] hover:bg-[#A259FF] hover:text-white transition">
              Admin Login
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
