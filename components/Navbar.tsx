"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaInstagram, FaWhatsapp, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo + Name */}
        <div className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="logo" width={44} height={44} />
          <span className="font-bold text-lg text-brandBrown tracking-wide">
            PVM Agro Tech Pvt Ltd
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link href="/" className="relative group">
            Home
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all"></span>
          </Link>
          <Link href="/about" className="relative group">
            About
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all"></span>
          </Link>
          <Link href="/products" className="relative group">
            Products
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all"></span>
          </Link>
          <Link href="/contact" className="relative group">
            Contact
            <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-green-500 group-hover:w-full transition-all"></span>
          </Link>

          {/* Social Icons */}
          <div className="flex gap-3 ml-6">
            <Link
              href="https://www.instagram.com/pvmagrotechpvtltd"
              target="_blank"
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-pink-100 hover:text-pink-600 transition"
            >
              <FaInstagram size={18} />
            </Link>
            <Link
              href="https://wa.me/919876543210"
              target="_blank"
              className="p-2 rounded-full bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600 transition"
            >
              <FaWhatsapp size={18} />
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <nav className="flex flex-col items-center gap-4 py-6 text-gray-700 font-medium">
            <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/products" onClick={() => setMenuOpen(false)}>Products</Link>
            <Link href="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4">
              <Link
                href="https://www.instagram.com/pvmagrotechpvtltd"
                target="_blank"
                className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-pink-100 hover:text-pink-600 transition"
              >
                <FaInstagram size={20} />
              </Link>
              <Link
                href="https://wa.me/919876543210"
                target="_blank"
                className="p-3 rounded-full bg-gray-100 text-gray-600 hover:bg-green-100 hover:text-green-600 transition"
              >
                <FaWhatsapp size={20} />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
