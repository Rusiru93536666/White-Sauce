"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "Home", href: "#hero" },
    { name: "Products", href: "#product" },
    { name: "Recipes", href: "#recipes" },
    { name: "FAQ", href: "#faq" },
  ];

  const handleScroll = (href: string) => {
    const section = document.querySelector(href);
    section?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false); // Close mobile menu on click
  };

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-white/30 backdrop-blur-md shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold text-gray-800">
          White<span className="text-gray-400">Sauce</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-black font-medium">
          {menuItems.map((item) => (
            <li
              key={item.name}
              className="hover:text-gray-400 cursor-pointer transition"
              onClick={() => handleScroll(item.href)}
            >
              {item.name}
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/90 backdrop-blur-md shadow-lg border-t border-gray-100">
          <ul className="flex flex-col items-center py-4 space-y-4 text-gray-700 font-medium">
            {menuItems.map((item) => (
              <li
                key={item.name}
                className="hover:text-gray-400 cursor-pointer transition"
                onClick={() => handleScroll(item.href)}
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
