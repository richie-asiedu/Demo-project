"use client";
import Link from 'next/link';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed w-full z-50 bg-white/60 backdrop-blur border-b">
      <div className="w-[90%] flex items-center justify-between h-20 m-auto text-nowrap">
        <div className="flex items-center">
          <div className="font-extrabold text-[18px] md:text-[20px] xl:text-[35px]">📱 FAT JOE PHONES & ACCESSORIES</div>
        </div>

        <nav className="hidden md:flex md:flex-nowrap items-center gap-3 ml-3">
          <Link href="#home" className="hover:text-blue-700">Home</Link>
          <Link href="#new" className="hover:text-blue-700">New Arrivals</Link>
          <Link href="#products" className="hover:text-blue-700">Products</Link>
          <Link href="#testimonials" className="hover:text-blue-700">Testimonials</Link>
          <Link href="#contact" className="hover:text-blue-700">Contact</Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden md:inline-flex bg-primary text-[15px] md:text-[20px] text-extrabold text-blue-700 px-4 py-2 rounded-lg">Login</button>

          <button onClick={() => setOpen(!open)} className="md:hidden p-2">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 6H20M4 12H20M4 18H20" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </div>
      </div>

      {open && (
        <motion.div initial={{opacity:0, y:-10}} animate={{opacity:1, y:0}} className="md:hidden bg-white border-t">
          <div className="flex flex-col p-4 gap-2">
            <Link href="#home" className="hover:text-blue-600">Home</Link>
            <Link href="#new" className="hover:text-blue-600">New Arrivals</Link>
            <Link href="#products" className="hover:text-blue-600">Products</Link>
            <Link href="#testimonials" className="hover:text-blue-600">Testimonials</Link>
            <Link href="#contact" className="hover:text-blue-600">Contact</Link>
            <button className="flex bg-primary text-[15px] text-extrabold text-blue-700 px-2 py-2 rounded-lg">Login</button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
