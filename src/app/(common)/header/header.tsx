import React from "react";
import Link from "next/link";
import Image from "next/image";

function Header() {
  return (
    <header className="absolute top-0 left-0 w-full z-50 backdrop-blur-md shadow-lg">
      <div className="mx-auto flex h-25  items-center justify-between px-2">

        <Link href='/'>
          <Image
            src='/logo.png'
            alt="Gym background"
            width={100}
            height={10}
            className="rounded-2xl"
          />
        </Link>


        {/* Navigation */}
        <nav className="hidden lg:flex space-x-10 text-gray-200 font-bold uppercase tracking-wider">
          <Link href="/home" className="hover:text-red-600 transition-all">Home</Link>
          <Link href="/about" className="hover:text-red-600 transition-all">About</Link>
          <Link href="/contact" className="hover:text-red-600 transition-all">Contact</Link>
        </nav>

        {/* Buttons */}
        <div className="hidden lg:flex space-x-6">
          <Link
            href="/auth/login"
            className="
              relative inline-flex items-center justify-center overflow-hidden uppercase
              rounded-2xl px-6 py-2 font-semibold
              border border-red-500 text-red-500
              shadow-md transition-colors
              hover:text-white
              before:content-[''] before:absolute before:inset-0
              before:bg-red-500 before:-translate-x-full
              before:transition-transform before:duration-500
              hover:before:translate-x-0
            "
          >
            <span className="relative z-10">Get stared now !</span>
          </Link>


        </div>

      </div>
    </header>
  );
}

export default Header;
