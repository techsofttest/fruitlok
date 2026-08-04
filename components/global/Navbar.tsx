"use client";
// components/global/Navbar.tsx
// Stateful navigation header. Displays a sticky burger + "Menu" text.
// Opens a beautifully centered modal drawer with links and contact details when clicked.

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Helper to handle link navigation and close the drawer
  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 p-6 bg-transparent">
        <div className="container mx-auto flex justify-between items-center">
          {/* Logo */}
          <Image
            src="/logo/logo.png"
            alt="Fruitlok Flavours Logo"
            width={140}
            height={108}
            className="h-auto w-auto max-h-20 md:max-h-24 cursor-pointer"
            onClick={() => handleLinkClick("hero")}
          />

          {/* Menu Button with Text & Animated SVG Burger Icon */}
          <button
            id="nav-menu-btn"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="flex items-center gap-3 px-5 py-2.5 bg-brand-green text-white font-flavours text-lg rounded-full hover:bg-brand-yellow hover:text-brand-green transition-all duration-300 z-50 shadow-sm group active:scale-95"
          >
            <span>Menu</span>
            <div className="relative w-6 h-5 flex flex-col justify-between overflow-hidden">
              {/* Top line */}
              <span
                className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${isOpen ? "rotate-45 translate-y-2" : ""
                  }`}
              />
              {/* Middle line */}
              <span
                className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 ${isOpen ? "-translate-x-full opacity-0" : ""
                  }`}
              />
              {/* Bottom line */}
              <span
                className={`w-6 h-0.5 bg-current rounded-full transition-all duration-300 origin-center ${isOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
              />
            </div>
          </button>
        </div>
      </header>

      {/* Centered Modal Drawer */}
      <div
        className={`fixed inset-0 z-40 flex items-center justify-center bg-zinc-950/75 backdrop-blur-md transition-all duration-500 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
          }`}
        onClick={() => setIsOpen(false)}
      >
        <div
          className={`relative bg-white w-[95%] md:w-[90%] max-w-3xl rounded-[2.5rem] p-8 md:p-14 shadow-2xl flex flex-col md:flex-row gap-10 md:gap-16 border-4 border-zinc-900 transition-all duration-500 scale-95 origin-center ${isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"
            }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Left Side: Navigation Links (aligned at the top) */}
          <div className="flex-1 flex flex-col justify-start">
            <h3 className="text-s font-semibold tracking-[0.25em] text-brand-green mb-8 border-b-2 border-zinc-100 pb-3">
              Navigation
            </h3>
            <nav className="flex flex-col gap-6">
              {[
                { label: "Our Products", id: "products" },
                { label: "About Us", id: "about-intro" },
                { label: "Reviews", id: "testimonials" },
                { label: "Why Choose Us", id: "why-us" },
                { label: "Industries We Serve ", id: "industries-we-serve" },

              ].map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className="group flex items-center gap-3 font-flavours text-3xl md:text-4xl font-extrabold text-zinc-950 hover:text-brand-green text-left transition-all duration-300 hover:translate-x-3 focus:outline-none"
                >
                  <span className="w-2.5 h-2.5 bg-brand-yellow rounded-full scale-0 group-hover:scale-100 transition-transform duration-300" />
                  <span>{link.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Right Side: Contact details */}
          <div className="flex-1 flex flex-col justify-between border-t-2 md:border-t-0 md:border-l-2 border-zinc-100 pt-8 md:pt-0 md:pl-10">
            <div>
              <h3 className="text-s font-semibold tracking-[0.25em] text-brand-green mb-8 border-b-2 border-zinc-100 pb-3">
                Get In Touch
              </h3>
              <div className="flex flex-col gap-6 text-zinc-900">
                {/* Headquarters */}
                <div className="group p-3 -mx-3 rounded-2xl hover:bg-zinc-50 transition-colors duration-300">
                  <p className="text-[12px] font-normal uppercase tracking-widest text-zinc-700">Headquarters</p>
                  <p className="text-zinc-950 font-bold mt-1 text-base">Fruitlok Flavours Pvt. Ltd.</p>
                  <p className="text-zinc-700 text-sm font-semibold">Kochi, Kerala, India</p>
                </div>
                {/* B2B Sales Email */}
                <div className="group p-3 -mx-3 rounded-2xl hover:bg-zinc-50 transition-colors duration-300">
                  <p className="text-[12px] font-normal uppercase tracking-widest text-zinc-700">B2B Sales Email</p>
                  <a
                    href="mailto:sales@fruitlokflavours.com"
                    className="block text-brand-green font-bold hover:text-brand-yellow text-sm md:text-base mt-1 transition-colors"
                  >
                    sales@fruitlokflavours.com
                  </a>
                </div>
                {/* Call Us */}
                <div className="group p-3 -mx-3 rounded-2xl hover:bg-zinc-50 transition-colors duration-300">
                  <p className="text-[12px] font-normal uppercase tracking-widest text-zinc-700">Call Us</p>
                  <a
                    href="tel:+914842345678"
                    className="block text-zinc-950 font-bold hover:text-brand-green text-base mt-1 transition-colors"
                  >
                    +91 484 234 5678
                  </a>
                </div>
              </div>
            </div>

            {/* Micro branding */}
            {/* <div className="mt-8 pt-6 border-t-2 border-zinc-100 flex items-center gap-3">
              <Image
                src="/logo/logo.png"
                alt=""
                width={45}
                height={36}
                className="h-auto w-auto"
              />
              <p className="text-xs font-black text-zinc-950 font-flavours uppercase tracking-wider">
                From the Heart of Kerala
              </p>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
