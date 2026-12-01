import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="w-full bg-[#151923] text-white px-6 md:px-10 lg:px-16 py-16">

      <div className="max-w-7xl mx-auto">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* COLUMN 1 - LOGO */}
          <div>
            <img src="pic/icon.png" alt="" />

            <p className="text-gray-400 text-sm leading-7 max-w-xs mb-6">
              Edwin Diaz is a software and web technologies
              engineer, a life coach trainer who is also a serial.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-3">

              {["G", "♥️", "◎", "in"].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[#303744] flex items-center justify-center text-white text-sm font-bold hover:bg-[#e76f3c] transition"
                >
                  {item}
                </a>
              ))}

            </div>
          </div>

          {/* COLUMN 2 - ABOUT */}
          <div>
            <h3 className="text-xl font-bold mb-7">
              About
            </h3>

            <ul className="space-y-5 text-gray-300 text-sm">

              <li>
                <Link to="/" className="hover:text-[#e76f3c] transition">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-[#e76f3c] transition">
                  About
                </Link>
              </li>

              <li>
                <Link to="/services" className="hover:text-[#e76f3c] transition">
                  Service
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-[#e76f3c] transition">
                  Contact
                </Link>
              </li>

            </ul>
          </div>

          {/* COLUMN 3 - COMPANY */}
          <div>
            <h3 className="text-xl font-bold mb-7">
              Company
            </h3>

            <ul className="space-y-5 text-gray-300 text-sm">

              <li>
                <a href="#" className="hover:text-[#e76f3c] transition">
                  Why Car Doctor
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#e76f3c] transition">
                  About
                </a>
              </li>

            </ul>
          </div>

          {/* COLUMN 4 - SUPPORT */}
          <div>
            <h3 className="text-xl font-bold mb-7">
              Support
            </h3>

            <ul className="space-y-5 text-gray-300 text-sm">

              <li>
                <a href="#" className="hover:text-[#e76f3c] transition">
                  Support Center
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#e76f3c] transition">
                  Feedback
                </a>
              </li>

              <li>
                <a href="#" className="hover:text-[#e76f3c] transition">
                  Accessibility
                </a>
              </li>

            </ul>
          </div>

        </div>

        {/* BOTTOM BORDER */}
        <div className="border-t border-gray-700 mt-14 pt-7 text-center">

          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Car Doctor. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}