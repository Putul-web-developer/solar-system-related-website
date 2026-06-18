import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 z-50 bg-white shadow-md w-full">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-green-600"
        >
          Chandrawati Infrastructure
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 font-medium">
          <Link to="/" className="hover:text-green-600 transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-green-600 transition">
            About
          </Link>

          <Link to="/solar" className="hover:text-green-600 transition">
            Solar System Details
          </Link>

          <Link to="/founder" className="hover:text-green-600 transition">
            Founder
          </Link>

          <Link to="/contact" className="hover:text-green-600 transition">
            Contact
          </Link>
        </div>

        {/* Button */}
        <Link
          to="/contact"
          className="hidden md:inline-block bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-full transition"
        >
          Free Survey
        </Link>


      </div>
    </nav>
  );
}