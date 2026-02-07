"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-10 py-6 bg-white shadow-sm">
      {/* Logo / Home Link */}
      <Link href="/">
        <h1 className="text-2xl font-bold text-[#4C6FFF] cursor-pointer">CertifyPro</h1>
      </Link>

      <div className="flex items-center gap-4">
        <Link className="text-[#4A5568] hover:text-[#4C6FFF] transition" href="#">Features</Link>
        <Link className="text-[#4A5568] hover:text-[#4C6FFF] transition" href="#">Pricing</Link>
        <Link className="text-[#4A5568] hover:text-[#4C6FFF] transition" href="#">About</Link>

        {/* User Login */}
        <Link href="/login">
          <button className="px-5 py-2 rounded-full border border-[#4C6FFF] text-[#4C6FFF] hover:bg-[#4C6FFF] hover:text-white transition">
            Login
          </button>
        </Link>

        {/* Admin Login */}
        <Link href="/admin/login">
          <button className="px-5 py-2 rounded-full border border-[#A259FF] text-[#A259FF] hover:bg-[#A259FF] hover:text-white transition">
            Admin Login
          </button>
        </Link>
      </div>
    </nav>
  );
}
