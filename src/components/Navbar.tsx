export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2">
          <span className="text-4xl font-bold text-teal-500">+</span>

          <div>
            <h1 className="text-2xl font-bold text-blue-950">
              eDOKITA
            </h1>
            <p className="text-xs text-blue-900 -mt-1">
              Find a Doctor
            </p>
          </div>
        </a>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <a href="/" className="text-blue-950 font-semibold hover:text-teal-500">
            Home
          </a>

          <a href="#how-it-works" className="text-gray-600 hover:text-teal-500">
            How It Works
          </a>

          <a href="#about" className="text-gray-600 hover:text-teal-500">
            About Us
          </a>

          <a href="#contact" className="text-gray-600 hover:text-teal-500">
            Contact
          </a>
        </nav>

        {/* Profile */}
        <div className="hidden md:flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-900 text-white flex items-center justify-center font-semibold">
            AO
          </div>
        </div>

      </div>
    </header>
  );
}