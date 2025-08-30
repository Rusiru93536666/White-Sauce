import React from "react";
import { Instagram, Facebook, Phone, Mail } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800 py-10 px-6 w-screen">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        
        {/* Brand / About */}
        <div>
          <h2 className="text-xl font-bold mb-3">White Sauce</h2>
          <p className="text-sm leading-relaxed">
            Crafted with rich flavors and creamy perfection, our white sauce
            makes every dish special. Elevate your meals with our premium taste.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl font-bold mb-3">Quick Links</h2>
          <ul className="space-y-2 text-sm">
            <li><a href="#hero" className="hover:text-gray-500">Home</a></li>
            <li><a href="#product" className="hover:text-gray-500">Products</a></li>
            <li><a href="#recipes" className="hover:text-gray-500">Recipes</a></li>
            <li><a href="#faq" className="hover:text-gray-500">FAQ</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="text-xl font-bold mb-3">Contact Us</h2>
          <ul className="space-y-3 text-sm">
            <li className="flex justify-center md:justify-start items-center gap-2">
              <Phone className="w-4 h-4" /> +94 77 123 4567
            </li>
            <li className="flex justify-center md:justify-start items-center gap-2">
              <Mail className="w-4 h-4" /> info@whitesauce.com
            </li>
            <li className="flex justify-center md:justify-start gap-4 mt-2">
              <a href="#" aria-label="Instagram" className="hover:text-gray-500">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Facebook" className="hover:text-gray-500">
                <Facebook className="w-5 h-5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="border-t border-gray-300 mt-8 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} White Sauce. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
