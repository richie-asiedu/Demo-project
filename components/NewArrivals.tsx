"use client";
import ProductCard from "./ProductCard";
import { products } from "../data/products";

export default function NewArrivals() {
  const newItems = products.filter((p) => p.newArrival).slice(0, 6);

  return (
    <section id="new" className="py-4 ml-[10%]">
      <div className="container">
        <h2 className="text-4xl md:6xl font-extrabold mb-4">New Arrivals</h2>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {newItems.map((p) => (
            <div key={p.id} className="min-w-[280px] max-h-[250px] cursor-pointer">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
