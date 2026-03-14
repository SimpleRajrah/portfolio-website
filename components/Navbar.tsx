"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 p-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-50">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Simple Rajrah</h1>

        {/* Desktop Links */}
<div className="hidden md:flex space-x-6 items-center">
    <Link href="/" className="hover:text-gray-600">
    Home
  </Link>
  <Link href="/about" className="hover:text-gray-600">
    About
  </Link>

  <Link href="/research" className="hover:text-gray-600">
    Research
  </Link>

  <Link href="/publications" className="hover:text-gray-600">
    Publications
  </Link>
  <Link href="/teaching" className="hover:text-gray-600">
    Teaching
  </Link>
  <Link href="/projects-engagements" className="hover:text-gray-600">
    Projects
  </Link>


  <Link href="/resume" className="hover:text-gray-600">
    Resume
  </Link>
</div>

        {/* Mobile Hamburger / Close Button */}
        <div className="md:hidden relative z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black focus:outline-none"
          >
            {isOpen ? (
              // Close (X) icon
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              // Hamburger icon
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Slide-in Menu from RIGHT */}
      <div
  className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out md:hidden z-40
  ${isOpen ? "translate-x-0" : "translate-x-full"}`}
>
  <div className="flex flex-col mt-20 p-6 space-y-6">
    <Link
      href="/"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      Home
    </Link>

    <Link
      href="/about"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      About
    </Link>

    <Link
      href="/research"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      Research
    </Link>

    <Link
      href="/publications"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      Publications
    </Link>

    <Link
      href="/teaching"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      Teaching
    </Link>
    <Link
      href="/projects-engagements"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      Project
    </Link>

    <Link
      href="/resume"
      onClick={() => setIsOpen(false)}
      className="hover:text-gray-600"
    >
      Resume
    </Link>

  </div>
</div>
    </nav>
  );
}