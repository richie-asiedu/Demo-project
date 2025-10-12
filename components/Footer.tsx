"use client";

import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<null | "idle" | "loading" | "ok" | "error">("idle");

  const subscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 800));
    setStatus("ok");
    setEmail("");
  };

  return (
    <footer className="bg-gray-900 text-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-bold">FD</div>
              <div>
                <div className="font-bold text-lg">FALAADEALSGH</div>
                <div className="text-sm text-gray-400">Premium phones & accessories</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm">Trusted shop with fast shipping and friendly support. Upgrade your gear today.</p>

            <div className="mt-6">
              <form onSubmit={subscribe} className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 rounded bg-gray-800 border border-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white font-medium"
                  disabled={status === "loading"}
                >
                  {status === "loading" ? "..." : "Subscribe"}
                </button>
              </form>
              {status === "ok" && <div className="mt-2 text-sm text-green-400">Subscribed! Check your inbox.</div>}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Shop</h4>
            <ul className="text-sm text-gray-400 space-y-2">
              <li><a href="#products" className="hover:text-white">All Products</a></li>
              <li><a href="#new" className="hover:text-white">New Arrivals</a></li>
              <li><a href="#sale" className="hover:text-white">On Sale</a></li>
              <li><a href="#brands" className="hover:text-white">Brands</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="text-sm text-gray-400 space-y-2">
              <li><a href="#help" className="hover:text-white">Help Center</a></li>
              <li><a href="#shipping" className="hover:text-white">Shipping & Returns</a></li>
              <li><a href="#warranty" className="hover:text-white">Warranty</a></li>
              <li><a href="#contact" className="hover:text-white">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3">Follow us</h4>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="p-2 rounded bg-gray-800 hover:bg-gray-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2V12h2.2V9.8c0-2.2 1.3-3.4 3.3-3.4.95 0 1.95.17 1.95.17v2.16h-1.1c-1.08 0-1.42.68-1.42 1.38V12h2.42l-.39 2.9h-2.03v7A10 10 0 0022 12z"/></svg>
              </a>
              <a href="#" aria-label="Twitter" className="p-2 rounded bg-gray-800 hover:bg-gray-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.1 1.53-1.9-.68.4-1.44.68-2.24.83A3.5 3.5 0 0012.1 8c0 .28.03.56.09.83-2.9-.15-5.47-1.54-7.19-3.66-.3.52-.47 1.12-.47 1.76 0 1.22.62 2.3 1.58 2.93-.57-.02-1.1-.18-1.56-.44v.04c0 1.7 1.2 3.12 2.78 3.44-.29.08-.6.12-.92.12-.23 0-.46-.02-.68-.06.46 1.44 1.8 2.5 3.38 2.53A7.02 7.02 0 012 19.54 9.9 9.9 0 008.27 21c6.08 0 9.41-5.03 9.41-9.41v-.43c.64-.46 1.2-1.03 1.64-1.68-.59.26-1.22.44-1.88.52.68-.4 1.2-1.02 1.45-1.77z"/></svg>
              </a>
              <a href="#" aria-label="Instagram" className="p-2 rounded bg-gray-800 hover:bg-gray-700">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm5 6.2A3.8 3.8 0 1015.8 12 3.8 3.8 0 0012 8.2zM18.5 6.1a1.1 1.1 0 11-1.1-1.1 1.1 1.1 0 011.1 1.1z"/></svg>
              </a>
            </div>

            <div className="mt-6">
              <div className="text-sm text-gray-400 mb-2">We accept</div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-xs">VISA</div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-xs">MOMO</div>
                <div className="w-10 h-6 bg-white/10 rounded flex items-center justify-center text-xs">AMEX</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <div>© {new Date().getFullYear()} FALAADEALSGH. All rights reserved.</div>
          <div className="mt-3 md:mt-0 flex gap-4">
            <a href="#privacy" className="hover:text-white">Privacy</a>
            <a href="#terms" className="hover:text-white">Terms</a>
            <a href="#sitemap" className="hover:text-white">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
