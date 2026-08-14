"use client";
// components/global/Navbar.tsx
// Redesigned navigation header matching the requested layout:
// - Fully white background with rounded bottom corners (rounded-b-[2rem])
// - Logo on the left end (increased size)
// - Menu links (all text brand green, chevron only for Products, chevron is brand green and fully visible)
// - 3D Search Bar matching the 3D button feel
// - 3D JackfruitButton CTA at the far right end (larger size, readable text, with strong CTA quote)

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import JackfruitButton from "@/components/ui/JackfruitButton";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLinkClick = (id: string, path?: string) => {
    if (path) {
      router.push(path);
      return;
    }
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleLogoClick = () => {
    if (pathname !== "/") {
      router.push("/");
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "Products", id: "products", path: "/products", hasDropdown: true },
    { label: "Contact Us", id: "contact", path: "/contact" },
    { label: "About Us", id: "about", path: "/about" },
    { label: "Reviews", id: "testimonials" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-4 px-6 md:px-12 bg-white rounded-b-[2rem] border-b-2 border-zinc-200">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">

        {/* Left: Brand Logo */}
        <div className="flex items-center">
          <Image
            src="/logo/logo.png"
            alt="Fruitlok Flavours Logo"
            width={170}
            height={128}
            className="h-16 md:h-20 w-auto cursor-pointer object-contain"
            onClick={handleLogoClick}
            priority
          />
        </div>

        {/* Middle-Left: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleLinkClick(item.id, item.path)}
              className="flex items-center gap-1.5 font-flavours text-xl font-bold text-brand-green hover:opacity-85 transition-opacity focus:outline-none cursor-pointer"
            >
              <span>{item.label}</span>
              {item.hasDropdown && (
                <svg
                  className="w-5 h-5 text-brand-green mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
              )}
            </button>
          ))}
        </nav>

        {/* Middle-Right: 3D Search Bar */}
        <div className="flex-1 max-w-xs mx-2 hidden md:block">
          <div className="relative group/search pb-1">
            {/* 3D Depth Layer (Shadow) — Reduced to 4px depth, brand-yellow */}
            <div className="absolute inset-0 top-1 left-0.5 w-full h-full bg-brand-yellow rounded-full z-0 pointer-events-none" />

            {/* Input Face Layer — Thinner green border, translates less (0.5) */}
            <div className="relative z-10 w-full transition-transform duration-100 ease-out active:translate-y-0.5 focus-within:translate-y-0.5">
              <input
                type="text"
                placeholder="Search tropical ingredients..."
                className="w-full bg-white border-2 border-brand-green rounded-full py-2.5 pl-12 pr-4 text-sm font-sans font-bold focus:outline-none transition-colors text-zinc-900 placeholder-brand-green/75"
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-green">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Larger CTA Button with high-impact quote */}
        <div className="flex items-center">
          <JackfruitButton
            variant="filled"
            size="md"
            colorClass="text-brand-green"
            textClass="text-white text-base tracking-wide"
            onClick={() => handleLinkClick("cta-button")}
          >
            Order Free Samples!
          </JackfruitButton>
        </div>

      </div>
    </header>
  );
}
