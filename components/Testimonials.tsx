"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Testimonial = {
  quote: string;
  name: string;
  title?: string;
  avatar?: string;
};

const testimonials: Testimonial[] = [
  {
    quote: "Fantastic service and unbeatable prices — I upgraded my phone in minutes!",
    name: "Aisha Thompson",
    title: "Product Manager",
    avatar: "https://i.pravatar.cc/100?img=32",
  },
  {
    quote: "Fast shipping and great support. The accessory bundle was a perfect match.",
    name: "Liam Patel",
    title: "Freelancer",
    avatar: "https://i.pravatar.cc/100?img=12",
  },
  {
    quote: "High-quality products and clear warranty — would recommend to everyone.",
    name: "Sofia Romero",
    title: "Designer",
    avatar: "https://i.pravatar.cc/100?img=45",
  },
  {
    quote: "Excellent value for money. I'll definitely shop here again.",
    name: "Ethan Brown",
    title: "Teacher",
    avatar: "https://i.pravatar.cc/100?img=5",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 4500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonials" className="py-16 bg-white flex justify-center align-center m-auto">
      <div className="max-w-8xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-extrabold mb-6">What our customers say</h2>
        <div className="relative">
          <AnimatePresence initial={false} mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="p-6 bg-blue-200 rounded-lg shadow-md"
            >
              <p className="text-lg italic">“{testimonials[index].quote}”</p>
              <footer className="mt-4 flex items-center justify-center gap-3">
                <img src={testimonials[index].avatar} alt={testimonials[index].name} className="w-12 h-12 rounded-full object-cover" />
                <div className="text-left">
                  <div className="font-semibold text-blue-600">{testimonials[index].name}</div>
                  <div className="text-sm text-gray-500">{testimonials[index].title}</div>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="flex justify-center gap-2 mt-4">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Show testimonial ${i + 1}`}
                className={`w-3 h-3 rounded-full ${i === index ? 'bg-blue-600' : 'bg-gray-300'}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
