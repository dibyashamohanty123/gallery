import { LayoutGrid, Phone, Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = ["Home", "About Us", "Programs", "Solutions", "Resources", "Gallery"];

export default function GalleryNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0F2B5B] text-white shadow-sm">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 h-16">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <LayoutGrid className="w-5 h-5" />
          <span className="font-bold text-lg tracking-wide">GALLERY</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link}
              className={`text-sm font-medium ${
                link === "Gallery"
                  ? "text-blue-400 border-b-2 border-blue-400"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link}
            </button>
          ))}
        </nav>

        {/* Button */}
        <button className="hidden sm:flex items-center gap-2 bg-[#2563EB] px-4 py-2 rounded-full hover:bg-[#1D4ED8] transition">
          <Phone className="w-4 h-4" />
          Get in Touch
        </button>

        {/* Mobile */}
        <button className="lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}