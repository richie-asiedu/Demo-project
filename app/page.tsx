import Hero from "../components/Hero";
import NewArrivals from "../components/NewArrivals";
import ProductCard from "../components/ProductCard";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Link from "next/link";
import { products } from "../data/products";

const page = () => {

  return (
    <>
      <Hero />

      <main className="w-full py-12">
        <NewArrivals />

        <section id="products" className="py-12 md:ml-[10%] ml-[2%] md:mr-[5%]">
          <h2 className="text-4xl font-extrabold mb-6">Featured Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-w-[300px] cursor-pointer">
            {products.slice(0, 8).map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-6 flex justify-center align-center">
                 <Link href="#" className="inline-flex items-center border border-black-200 px-5 py-3 rounded-lg hover:bg-blue-200">View More</Link>
            </div>
        </section>
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default page;