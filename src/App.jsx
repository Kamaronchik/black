import React from "react";
import logo from "./assets/logo.png";
import woman from "./assets/woman.png";
import grass from "./assets/grass.png";
import house from "./assets/house.png";
import tree from "./assets/tree.png";
import flowers from "./assets/flowers.png";
import machine from "./assets/machine.png";
import messages from "./assets/messages.png";
import grass_cutter from "./assets/grass_cutter.png";

export default function App() {
  return (
    <div className="bg-stone-50 min-h-screen" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      <header className="sticky top-0 z-50 bg-white border-b border-stone-100 shadow-sm px-12 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} className="w-7" alt="" />
          <span className="text-xl font-bold text-green-900">Affiliate</span>
        </div>

        <nav className="flex gap-8 text-sm text-stone-500">
          <a>Pages</a>
          <a>Categories</a>
          <a>Blog</a>
          <a>Reviews</a>
          <a>Buying Guides</a>
        </nav>

        <button className="bg-green-800 text-white px-5 py-2 rounded-lg">
          Sign up
        </button>
      </header>

      <section className="mx-12 mt-10 bg-green-50 rounded-2xl p-14 flex flex-wrap gap-8 items-center justify-between">
        <img src={woman} className="w-72" alt="" />

        <div className="max-w-lg">
          <h2 className="text-4xl font-bold text-green-950 mb-5">
            Easy-to-use Template for building Affiliate Sites
          </h2>

          <p className="text-stone-500 mb-6">
            Affiliate template for building professional affiliate websites.
          </p>

          <button className="bg-green-800 text-white px-6 py-3 rounded-lg">
            Buy this Template →
          </button>
        </div>
      </section>

      <section className="mx-12 mt-14">
        <h3 className="text-3xl font-bold text-green-950 mb-8">
          Latest from the Blog
        </h3>

        <div className="flex gap-7 flex-wrap">

          <div className="flex-[2] bg-white rounded-2xl shadow">
            <img src={grass} className="h-64 w-full object-cover" />
            <div className="p-6">
              <h4 className="font-bold text-green-900">
                How to Prep Your Lawn
              </h4>
              <p className="text-sm text-gray-400">
                Discover the secrets to a healthy lawn.
              </p>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl shadow">

            <div className="flex gap-3 p-4 border-b">
              <img src={house} className="w-16 h-12" />
              <p className="text-sm">Hedge Trimming Tips</p>
            </div>

            <div className="flex gap-3 p-4 border-b">
              <img src={tree} className="w-16 h-12" />
              <p className="text-sm">Dying Tree Guide</p>
            </div>

            <div className="flex gap-3 p-4">
              <img src={flowers} className="w-16 h-12" />
              <p className="text-sm">Best Flowers</p>
            </div>

          </div>

        </div>
      </section>

      <section className="mx-12 mt-12 bg-green-800 rounded-2xl p-7 flex justify-between items-center flex-wrap gap-5">
        <div className="flex items-center gap-4">
          <img src={messages} className="w-7" />
          <div>
            <p className="text-white font-semibold">Best Products in Lawncare</p>
            <p className="text-green-200 text-sm">Top-rated products list</p>
          </div>
        </div>

        <button className="bg-white text-green-800 px-6 py-3 rounded-lg">
          See the List →
        </button>
      </section>

      <section className="mx-12 mt-14">
        <h3 className="text-3xl font-bold text-green-950 mb-8">
          Product Reviews
        </h3>

        <div className="flex gap-7 flex-wrap">

          <div className="flex-1 bg-white rounded-2xl shadow">
            <img src={grass_cutter} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h4 className="font-bold">Lawnmower Xtreme</h4>
              <p className="text-sm text-gray-400">Best mower</p>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl shadow">
            <img src={machine} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h4 className="font-bold">Ultra Grow Fertilizer</h4>
              <p className="text-sm text-gray-400">Boost growth</p>
            </div>
          </div>

          <div className="flex-1 bg-white rounded-2xl shadow">
            <img src={tree} className="h-48 w-full object-cover" />
            <div className="p-5">
              <h4 className="font-bold">Hedge Clippers</h4>
              <p className="text-sm text-gray-400">Trim easily</p>
            </div>
          </div>

        </div>
      </section>

      <section className="mx-12 mt-14 bg-green-50 rounded-2xl p-14 flex flex-wrap gap-8 items-center justify-between">
        <img src={woman} className="w-64" />

        <div className="max-w-md">
          <h3 className="text-2xl font-bold text-green-950 mb-4">
            Newsletter Signup
          </h3>

          <input
            type="email"
            placeholder="Your email"
            className="w-full border p-3 rounded mb-4"
          />

          <button className="bg-amber-400 text-white px-6 py-3 rounded">
            Subscribe
          </button>
        </div>
      </section>

      <footer className="bg-green-950 mt-16 px-12 py-10 text-green-300">
        <h4 className="text-white text-xl mb-4">Affiliate</h4>
        <p className="text-sm">
          Template for affiliate marketing websites.
        </p>
      </footer>

    </div>
  );
}