import { Link, NavLink } from "react-router";

export default function Navbar() {
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/service-details" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    // @ts-ignore - React JSX runtime declarations are unavailable in this project setup.
    <header className="w-full bg-white">
      <nav className="max-w-7xl mx-auto px-5 py-5 flex items-center justify-between">

        <Link to="/" className="flex flex-col items-center">
            <div className="text-4xl text-[#e76f7b]">
              <img src="pic/icon.png" alt="" />
            </div>
          </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }: { isActive: boolean }) =>
                `text-sm transition ${
                  isActive
                    ? "text-red-500 font-semibold"
                    : "text-gray-800 hover:text-red-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <div className="flex space-x-4 items-center">
          
          <Link to="/cart-details" className="text-gray-800 hover:text-red-500 transition">
           <img src="/pic/Vector.png" alt="" 
          />
          </Link>
          <img src="/pic/Frame.png" alt="" />
        </div>
        <Link
          to="/appointment"
          className="border border-red-500 text-red-500 px-5 py-2 text-sm hover:bg-red-500 hover:text-white transition"
        >
          Appointment
        </Link>

      </nav>
    </header>
  );
}