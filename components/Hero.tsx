"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Hero() {
  const images = [
    "https://www.stuff.tv/wp-content/uploads/sites/2/2021/04/Stuff-Best-Laptop-Lead.png?quality=75&w=1080", 
    "https://9to5toys.com/wp-content/uploads/sites/5/2022/05/airpods-pro-max-sale.jpg", 
    "https://www.cnet.com/a/img/resize/c7e12594338ead9847f3c411f878ef2673ba5d20/hub/2024/09/13/61e90bfe-868b-4a2d-ae5f-25db8bc086db/iphone-16-plus-iphone-16-4535.jpg?auto=webp&fit=crop&height=675&width=1200",   
    "https://m.media-amazon.com/images/I/718yxonHN8L._AC_SL1500_.jpg",
  ];
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 w-full h-full">
        {images.map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Hero Slide ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${current === idx ? 'opacity-100' : 'opacity-0'}`}
            draggable={false}
          />
        ))}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      <div className="container relative z-10 text-white flex flex-col items-center mt-[5%]">
        <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8 }} className="text-center">
          <h1 className="text-4xl xl:text-7xl font-extrabold drop-shadow-lg">UPGRADE YOUR GEAR WITH <span className="text-blue-700 font-sans">FALAADEALS</span></h1>
          <p className="mt-4 text-lg text-bold max-w-xl mx-auto drop-shadow">Premium phones, accessories and unbeatable deals — all in one place.</p>
          <div className="mt-6 flex gap-3 justify-center">
            <Link href="#products" className="inline-flex items-center bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg text-white">Shop Now</Link>
            <Link href="#new" className="inline-flex items-center border border-white px-6 py-3 rounded-lg hover:bg-blue-300">New Arrivals</Link>
          </div>
          <div className="flex justify-center mt-8 gap-2">
            {images.map((_, idx) => (
              <button
                key={idx}
                className={`w-3 h-3 rounded-full ${current === idx ? 'bg-blue-500' : 'bg-white/50'} transition-colors`}
                onClick={() => setCurrent(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
