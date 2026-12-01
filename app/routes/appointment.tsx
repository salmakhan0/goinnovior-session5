// @ts-nocheck
import { Link } from "react-router";

export default function Appointment() {

  return (
    <main className="min-h-screen bg-[#F9FAF8] px-5 sm:px-8 lg:px-16">

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto flex items-center justify-between py-8">

        {/* Logo */}
        <Link to="/" className="flex flex-col items-center">
          <img src="/pic/icon.png" alt="Logo" className="w-10 h-10 mb-1" />
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-6 lg:gap-10 text-sm font-semibold text-gray-700">
          <Link to="/order" className="hover:text-red-500">
            Order
          </Link>

          <Link to="/order-review" className="hover:text-red-500">
            Order Review
          </Link>

          <Link to="/manage-inventory" className="hover:text-red-500">
            Manage Inventory
          </Link>

          <Link to="/login" className="hover:text-red-500">
            Login
          </Link>
        </div>

        {/* Mobile Menu */}
        <Link
          to="/login"
          className="md:hidden border border-red-500 text-red-500 px-4 py-2 rounded-lg text-sm"
        >
          Login
        </Link>
      </nav>

      {/* 404 Section */}
      <section className="min-h-[75vh] flex items-center justify-center">

        <div className="relative flex items-center justify-center">

          {/* 404 Text */}
         <img src="pic/404.png" alt="404" />

          {/* Illustration */}
          <div className="absolute bottom-0 right-0">
            <img src="pic/404-illustration.png" alt="Illustration" />
          </div>

        </div>

      </section>

    </main>
  );
}