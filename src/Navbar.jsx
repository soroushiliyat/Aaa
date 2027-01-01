
import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative w-full bg-white shadow-sm">
      <div className="container mx-auto px-8 py-5 flex flex-row-reverse items-center justify-between">

        {/* Hamburger - Right */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 hover:text-amber-600 transition-all"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Desktop Menu - Right */}
        <div className="hidden md:flex items-center gap-7">
          <a
            href="#menu"
            className="text-gray-700 hover:text-amber-600 hover:-translate-y-0.5 transition-all duration-200"
          >
            منو
          </a>

          <a
            href="#about"
            className="text-gray-700 hover:text-amber-600 hover:-translate-y-0.5 transition-all duration-200"
          >
            درباره ما
          </a>

          <a
            href="#contact"
            className="text-gray-700 hover:text-amber-600 hover:-translate-y-0.5 transition-all duration-200"
          >
            تماس با ما
          </a>
        </div>

        {/* Logo - Left */}
        <h1 className="text-2xl font-bold text-amber-600">
          رستوران نارنج
        </h1>

      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div
          className="absolute top-full right-0 w-full bg-white shadow-md flex flex-col gap-5 p-6 md:hidden z-50"
          dir="rtl"
        >
          <a
            href="#menu"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-amber-600 transition-all"
          >
            منو
          </a>

          <a
            href="#about"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-amber-600 transition-all"
          >
            درباره ما
          </a>

          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="text-gray-700 hover:text-amber-600 transition-all"
          >
            تماس با ما
          </a>
        </div>
      )}
    </nav>
  );
}
