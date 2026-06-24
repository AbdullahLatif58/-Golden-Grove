"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Menu, X } from "lucide-react";

export default function Header({ onCartClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = document.querySelector("section")?.offsetHeight || 400;
      setScrolled(window.scrollY > heroHeight - 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "HOME", href: "/" },
    { label: "SHOP", href: "/shop" },
    { label: "ABOUT", href: "/about" },
  ];

  return (
    <header
      className={`sticky top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-20 py-4 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm"
          : "bg-[#868586]"
      }`}
    >
      {/* Left: Nav links (hidden on mobile) */}
      <nav className="hidden md:flex items-center gap-6 font-medium text-white">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className="hover:text-green-500 transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Center: Logo */}
      <div className="flex justify-center flex-1">
        <Link href="/">
          <Image
            src="/LOGO.webp"
            alt="Logo"
            width={200}
            height={80}
            className="object-contain"
          />
        </Link>
      </div>

      {/* Right: Cart + Menu button */}
      <div className="flex items-center gap-4 text-white">
        <ShoppingBag
          strokeWidth={2.25}
          onClick={onCartClick}
          className="cursor-pointer hover:text-green-500 transition-colors"
        />

        {/* Hamburger menu (visible on mobile) */}
        <button
          className="md:hidden cursor-pointer hover:text-green-500 transition-colors"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={() => setMenuOpen(false)}
          ></div>

          <div className="fixed top-0 right-0 w-[80%] max-w-[320px] h-full bg-[#868586] text-white z-50 p-6 flex flex-col justify-between transition-transform duration-500">
            {/* Close button */}
            <div className="flex justify-end mb-8">
              <button
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="hover:text-green-400 transition-colors"
              >
                <X size={32} />
              </button>
            </div>

         
            <nav className="flex flex-col items-center gap-6 text-lg font-medium">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="hover:text-green-300 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

           
            <div className="flex justify-center mt-10">
              <button
                onClick={onCartClick}
                className="flex items-center gap-2 border border-white px-6 py-3 rounded-full hover:bg-white hover:text-[#868586] transition-all duration-300"
              >
                <ShoppingBag strokeWidth={2.25} /> Cart
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}