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
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500&display=swap');`}</style>

      <header className="sticky top-0 z-50 bg-white border-b border-stone-100 shadow-sm px-12 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} className="w-7" alt="logo" />
          <span className="text-xl font-bold text-green-900 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>Affiliate</span>
        </div>
        <nav className="flex gap-8 text-sm text-stone-500">
          <a className="hover:text-green-700 cursor-pointer transition-colors">Pages</a>
          <a className="hover:text-green-700 cursor-pointer transition-colors">Categories</a>
          <a className="hover:text-green-700 cursor-pointer transition-colors">Blog</a>
          <a className="hover:text-green-700 cursor-pointer transition-colors">Reviews</a>
          <a className="hover:text-green-700 cursor-pointer transition-colors">Buying Guides</a>
        </nav>
        <button className="bg-green-800 hover:bg-green-900 text-white text-sm px-5 py-2.5 rounded-lg transition-colors font-medium">
          ✉ Sign up
        </button>
      </header>

      <section className="mx-12 mt-10 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-14 flex items-center justify-between flex-wrap gap-8 overflow-hidden relative">
        <div className="absolute top-0 right-80 w-48 h-48 bg-green-200 opacity-20 rounded-full -translate-y-1/2" />
        <div className="absolute bottom-0 left-64 w-72 h-72 bg-emerald-200 opacity-20 rounded-full translate-y-1/2" />
        <img src={woman} className="w-72 relative z-10" alt="hero" />
        <div className="max-w-lg relative z-10">
          <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold tracking-widest uppercase px-4 py-2 rounded-full mb-5">
            Introducing Affiliate Template for Webflow
          </span>
          <h2 className="text-4xl font-bold text-green-950 leading-tight mb-5 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
            Easy-to-use Template for building Affiliate Sites
          </h2>
          <p className="text-stone-500 text-base leading-relaxed mb-8">
            Affiliate is a Webflow template made for entrepreneurs who want a professional and polished site ready to start and grow their affiliate marketing business in any niche.
          </p>
          <button className="bg-green-800 hover:bg-green-900 text-white px-7 py-3.5 rounded-lg font-medium transition-all hover:-translate-y-0.5 shadow-md shadow-green-900/20">
            Buy this Template →
          </button>
        </div>
      </section>

      <div className="mx-12 my-14 h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent" />

      <section className="mx-12">
        <div className="flex items-baseline justify-between mb-8">
          <h3 className="text-3xl font-bold text-green-950 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>Latest from the Blog</h3>
          <a className="text-green-700 text-sm font-medium border-b border-green-700 pb-0.5 cursor-pointer hover:text-green-900 transition-colors">View All Blog Articles →</a>
        </div>
        <div className="flex flex-wrap gap-7">
          <div className="flex-[2] min-w-72 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
            <div className="relative h-64 overflow-hidden">
              <img src={grass} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="grass" />
              <span className="absolute top-4 left-4 bg-green-800 text-white text-xs font-semibold tracking-wider uppercase px-3 py-1.5 rounded-md">Lawn Care</span>
            </div>
            <div className="p-7">
              <h4 className="text-xl font-bold text-green-950 mb-3 leading-snug" style={{ fontFamily: "'Playfair Display', serif" }}>How to Prep Your Lawn in the Spring</h4>
              <p className="text-stone-400 text-sm leading-relaxed">This is the blog description text. This is the blog description text. Discover the secrets to a lush and healthy lawn this season.</p>
            </div>
          </div>

          <div className="flex-1 min-w-56 flex flex-col bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex gap-4 items-start p-5 border-b border-stone-100 hover:bg-stone-50 cursor-pointer transition-colors group">
              <img src={house} className="w-20 h-16 object-cover rounded-lg flex-shrink-0" alt="house" />
              <div>
                <span className="text-xs text-green-700 font-semibold uppercase tracking-wider">Trimming</span>
                <p className="text-sm font-medium text-stone-700 mt-1 leading-snug group-hover:text-green-800 transition-colors">Secrets to Know About Hedge Trimming</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 border-b border-stone-100 hover:bg-stone-50 cursor-pointer transition-colors group">
              <img src={tree} className="w-20 h-16 object-cover rounded-lg flex-shrink-0" alt="tree" />
              <div>
                <span className="text-xs text-green-700 font-semibold uppercase tracking-wider">Trees</span>
                <p className="text-sm font-medium text-stone-700 mt-1 leading-snug group-hover:text-green-800 transition-colors">What to Do With a Dying Tree</p>
              </div>
            </div>
            <div className="flex gap-4 items-start p-5 hover:bg-stone-50 cursor-pointer transition-colors group">
              <img src={flowers} className="w-20 h-16 object-cover rounded-lg flex-shrink-0" alt="flowers" />
              <div>
                <span className="text-xs text-green-700 font-semibold uppercase tracking-wider">Gardening</span>
                <p className="text-sm font-medium text-stone-700 mt-1 leading-snug group-hover:text-green-800 transition-colors">Which Flowers Should You Plant in Your Garden</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-12 mt-12 bg-green-800 rounded-2xl p-7 flex justify-between items-center flex-wrap gap-5">
        <div className="flex items-center gap-4">
          <div className="bg-white/10 p-3 rounded-xl">
            <img src={messages} className="w-7" alt="messages" />
          </div>
          <div>
            <p className="text-white font-semibold text-base">Best Products in Lawncare</p>
            <p className="text-green-200 text-sm mt-0.5">View our curated list of top-rated products</p>
          </div>
        </div>
        <button className="bg-white text-green-800 font-semibold px-6 py-3 rounded-lg hover:bg-green-50 transition-colors text-sm shadow-lg">
          See the List →
        </button>
      </section>

      <div className="mx-12 my-14 h-px bg-gradient-to-r from-transparent via-stone-200 to-transparent" />

      <section className="mx-12">
        <div className="flex items-baseline justify-between mb-8">
          <h3 className="text-3xl font-bold text-green-950 tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>Latest Product Reviews</h3>
          <a className="text-green-700 text-sm font-medium border-b border-green-700 pb-0.5 cursor-pointer hover:text-green-900 transition-colors">View All Reviews →</a>
        </div>
        <div className="flex flex-wrap gap-7">
          {[
            { img: grass_cutter, title: "Lawnmower Xtreme", tag: "Editor's Pick", desc: "The best all-round mower for medium to large gardens. Quiet, efficient, and built to last." },
            { img: machine, title: "Ultra Grow Fertilizer", tag: "Top Rated", desc: "Supercharge your lawn with this premium slow-release formula loved by professionals." },
            { img: tree, title: "Hedge Clippers Pro", tag: "Best Value", desc: "Lightweight yet powerful clippers that make short work of even the thickest hedges." },
          ].map(({ img, title, tag, desc }) => (
            <div key={title} className="flex-1 min-w-52 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer group">
              <div className="relative h-48 overflow-hidden">
                <img src={img} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={title} />
                <span className="absolute top-3 left-3 bg-amber-400 text-white text-xs font-bold tracking-wide uppercase px-2.5 py-1 rounded-md">{tag}</span>
              </div>
              <div className="p-5">
                <h4 className="font-bold text-green-950 text-base mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>{title}</h4>
                <p className="text-stone-400 text-sm leading-relaxed">{desc}</p>
                <button className="mt-4 text-green-700 text-xs font-semibold uppercase tracking-wider border-b border-green-700 pb-0.5 hover:text-green-900 transition-colors">
                  Read Review →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-12 mt-14 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 rounded-2xl p-14 flex items-center justify-between flex-wrap gap-8 overflow-hidden relative">
        <div className="absolute bottom-0 right-96 w-56 h-56 bg-green-200 opacity-20 rounded-full translate-y-1/2" />
        <img src={woman} className="w-64 relative z-10" alt="newsletter" />
        <div className="max-w-md relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">✉️</span>
            <h3 className="text-2xl font-bold text-green-950" style={{ fontFamily: "'Playfair Display', serif" }}>Newsletter Signup</h3>
          </div>
          <p className="text-stone-500 text-sm leading-relaxed mb-6">
            Be the first to receive updates on articles, product reviews, courses, and more!
          </p>
          <input
            type="email"
            placeholder="Your email address"
            className="w-full border-2 border-stone-200 focus:border-green-600 rounded-xl px-4 py-3 text-sm outline-none transition-colors bg-white mb-4"
          />
          <div className="flex items-center gap-4">
            <button className="bg-amber-400 hover:bg-amber-500 text-white font-semibold px-7 py-3 rounded-lg text-sm transition-colors shadow-md shadow-amber-400/30">
              Subscribe
            </button>
            <a className="text-xs text-stone-400 underline cursor-pointer hover:text-stone-600 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </section>

      <footer className="bg-green-950 mt-16 px-12 pt-14 pb-8">
        <div className="flex flex-wrap gap-12 pb-12 border-b border-green-800">
          <div className="flex-1 min-w-52">
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} className="w-7 brightness-0 invert" alt="logo" />
              <span className="text-xl font-bold text-white tracking-tight" style={{ fontFamily: "'Playfair Display', serif" }}>Affiliate</span>
            </div>
            <div className="flex gap-2 mb-6">
              {["🌐", "🐦", "📸"].map((icon, i) => (
                <div key={i} className="w-9 h-9 rounded-full bg-green-800 hover:bg-green-700 flex items-center justify-center cursor-pointer transition-colors text-sm">
                  {icon}
                </div>
              ))}
            </div>
            <p className="text-green-300 text-sm leading-relaxed">
              <span className="text-white font-semibold">Affiliate</span> is a Webflow template made for entrepreneurs who want a professional and polished site ready to grow their affiliate marketing business.
            </p>
          </div>

          <div className="flex-1 min-w-52">
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Latest Articles</h4>
            <div className="flex flex-col gap-1">
              {[
                { img: grass, title: "How to Prep Your Lawn in the Spring" },
                { img: house, title: "Secrets to Know About Hedge Trimming" },
                { img: tree, title: "What to Do With a Dying Tree" },
              ].map(({ img, title }) => (
                <div key={title} className="flex gap-3 items-center py-3 border-b border-green-800 last:border-none cursor-pointer group">
                  <img src={img} className="w-14 h-10 object-cover rounded-lg flex-shrink-0 opacity-80 group-hover:opacity-100 transition-opacity" alt={title} />
                  <p className="text-green-300 text-xs leading-snug group-hover:text-white transition-colors">{title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-52">
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest">Browse</h4>
            <div className="flex mb-6">
              <input
                type="text"
                placeholder="Search..."
                className="flex-1 bg-green-900 border border-green-700 text-green-100 placeholder-green-500 rounded-l-lg px-3 py-2.5 text-sm outline-none focus:border-green-500"
              />
              <button className="bg-green-700 hover:bg-green-600 text-white px-4 py-2.5 rounded-r-lg text-sm font-medium transition-colors">
                Search
              </button>
            </div>
            <ul className="flex flex-col gap-1">
              {["About", "Categories", "Tools", "Contact", "Privacy Policy", "Affiliate Disclosure"].map(link => (
                <li key={link}>
                  <a className="text-green-400 hover:text-white text-sm cursor-pointer transition-colors leading-loose">{link}</a>
                </li>
              ))}
            </ul>
            <p className="text-green-600 text-xs mt-6 pt-4 border-t border-green-800">©2024 Your Brand Name</p>
          </div>
        </div>

        <div className="flex justify-between flex-wrap gap-4 pt-7 text-xs text-green-600">
          <div className="flex gap-6">
            {["Style Guide", "Licenses", "Changelog"].map(l => (
              <a key={l} className="hover:text-green-400 cursor-pointer transition-colors">{l}</a>
            ))}
          </div>
          <p>Powered by Webflow · Designed by Kevin Barrett</p>
        </div>
      </footer>
    </div>
  );
}