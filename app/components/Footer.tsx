"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-[#0D1B3E]">CertifyPro</h2>
          <p className="text-[#4A5568] mt-4 text-sm leading-relaxed">
            A modern certification platform that helps institutions, businesses, 
            and creators issue secure digital certificates in seconds.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-[#0D1B3E] mb-3">Quick Links</h3>
          <ul className="text-[#4A5568] space-y-2 text-sm">
            <li><Link href="/" className="hover:text-[#4C6FFF]">Home</Link></li>
            <li><Link href="/features" className="hover:text-[#4C6FFF]">Features</Link></li>
            <li><Link href="/pricing" className="hover:text-[#4C6FFF]">Pricing</Link></li>
            <li><Link href="/templates" className="hover:text-[#4C6FFF]">Templates</Link></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-lg font-semibold text-[#0D1B3E] mb-3">Resources</h3>
          <ul className="text-[#4A5568] space-y-2 text-sm">
            <li><Link href="/docs" className="hover:text-[#4C6FFF]">Documentation</Link></li>
            <li><Link href="/blog" className="hover:text-[#4C6FFF]">Blog</Link></li>
            <li><Link href="/support" className="hover:text-[#4C6FFF]">Support</Link></li>
            <li><Link href="/contact" className="hover:text-[#4C6FFF]">Contact Us</Link></li>
          </ul>
        </div>

        {/* Legal */}
        <div>
          <h3 className="text-lg font-semibold text-[#0D1B3E] mb-3">Legal</h3>
          <ul className="text-[#4A5568] space-y-2 text-sm">
            <li><Link href="/terms" className="hover:text-[#4C6FFF]">Terms of Service</Link></li>
            <li><Link href="/privacy" className="hover:text-[#4C6FFF]">Privacy Policy</Link></li>
            <li><Link href="/cookies" className="hover:text-[#4C6FFF]">Cookie Policy</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between text-sm text-[#4A5568]">
          <p>© {new Date().getFullYear()} CertifyPro. All rights reserved.</p>
          <p className="hover:text-[#4C6FFF] cursor-pointer">
            Built for Institutions, Startups & Creators
          </p>
        </div>
      </div>
    </footer>
  );
}
