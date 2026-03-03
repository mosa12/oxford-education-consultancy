"use client";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-oxford text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3 text-2xl font-bold">
          <span className="text-3xl">🎓</span> Oxford Education
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="hover:text-accent transition">Home</Link>
          <Link href="/about" className="hover:text-accent transition">About Us</Link>
          <Link href="/services" className="hover:text-accent transition">Services</Link>
          <Link href="/success-stories" className="hover:text-accent transition">Success Stories</Link>
          <Link href="/contact" className="hover:text-accent transition">Contact</Link>

          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-accent">
              Employee <ChevronDown size={18} />
            </button>
            <div className="absolute hidden group-hover:block bg-white text-oxford shadow-xl rounded-lg py-3 w-48 mt-2">
              <Link href="/employee" className="block px-6 py-2 hover:bg-gray-100">Employee Portal</Link>
              <Link href="/employee/apply" className="block px-6 py-2 hover:bg-gray-100">Apply for Job</Link>
            </div>
          </div>
        </div>

        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden">
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-oxford border-t border-white/20 px-6 py-6 flex flex-col gap-6 text-lg">
          <Link href="/" onClick={() => setMobileOpen(false)}>Home</Link>
          <Link href="/about" onClick={() => setMobileOpen(false)}>About</Link>
          <Link href="/services" onClick={() => setMobileOpen(false)}>Services</Link>
          <Link href="/success-stories" onClick={() => setMobileOpen(false)}>Success Stories</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact</Link>
          <Link href="/employee" onClick={() => setMobileOpen(false)}>Employee Portal</Link>
        </div>
      )}
    </nav>
  );
}