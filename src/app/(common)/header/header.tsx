import React from "react";
import Link from "next/link";

function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50  backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">

        <Link href="/" className="text-xl font-bold text-blue-600 hover:text-blue-800 transition">
          Logo
        </Link>


        <nav className="hidden lg:flex space-x-8 text-gray-700 font-medium">
          <Link href="/home" className="hover:text-blue-600 transition">
            Home
          </Link>
          <Link href="/about" className="hover:text-blue-600 transition">
            About
          </Link>
          <Link href="/contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </nav>


        <div className="hidden lg:flex space-x-4">
          <Link
            href="/auth/login"
            className="
              relative inline-flex items-center justify-center overflow-hidden
              rounded-3xl px-6 py-2 font-semibold text-white
              bg-blue-500 shadow-md transition-colors
              before:content-[''] before:absolute before:inset-0
              before:bg-white hover:text-blue-500 hover: border border-blue-500 before:-translate-x-full
              before:transition-transform before:duration-500
              hover:before:translate-x-0
            "
          >
            <span className="relative z-10">Login</span>
          </Link>

          <Link
            href="/auth/register"
            className="
              relative inline-flex items-center justify-center overflow-hidden
              rounded-3xl px-6 py-2 font-semibold
              border border-blue-500 text-blue-500
              shadow-md transition-colors
              hover:text-white
              before:content-[''] before:absolute before:inset-0
              before:bg-blue-500 before:-translate-x-full
              before:transition-transform before:duration-500
              hover:before:translate-x-0
            "
          >
            <span className="relative z-10">Register</span>
          </Link>

        </div>
      </div>
    </header>
  );
}

export default Header;
