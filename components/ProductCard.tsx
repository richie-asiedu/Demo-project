"use client";
import { motion } from "framer-motion";

export default function ProductCard({ product }: { product: { id: number; name: string; price: string; img?: string } }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} className="bg-white rounded-lg overflow-hidden shadow">
      <div className="h-40 bg-gray-100 flex items-center justify-center">
        <img src={product.img ?? '/vercel.svg'} alt={product.name} className="object-contain h-full" />
      </div>
      <div className="p-3">
        <div className="font-semibold">{product.name}</div>
        <div className="text-sm text-gray-600">{product.price}</div>
      </div>
    </motion.div>
  );
}
