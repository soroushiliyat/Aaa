
export default function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div
        className="container mx-auto px-8 py-5 flex items-center justify-between"
        dir="rtl"
      >
        {/* Navigation Links */}
        <div className="flex items-center gap-7">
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

        {/* Logo */}
        <h1 className="text-2xl font-bold text-amber-600">
          رستوران نارنج
        </h1>
      </div>
    </nav>
  );
}
