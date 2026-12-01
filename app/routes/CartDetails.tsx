import { Link } from "react-router";
import Footer from "../components/shared/Footer"; 

const cartItems = [
  {
    id: 1,
    name: "Maruthi Kit Top",
    description: "Car repair service",
    price: "$50.00",
    date: "22-10-2022",
    image: "/pic/cart2.png",
  },
  {
    id: 2,
    name: "Maruthi Kit Top",
    description: "Car maintenance service",
    price: "$50.00",
    date: "22-10-2022",
    image: "/pic/cart3.png",
  },
  {
    id: 3,
    name: "Maruthi Kit Top",
    description: "Professional car service",
    price: "$50.00",
    date: "22-10-2022",
    image: "/pic/cart4.png",
  },
];

function MenuIcon({ children }: { children: React.ReactNode }) {
  return (
    <button className="text-gray-500 hover:text-red-500 transition">
      {children}
    </button>
  );
}

export default function CartDetails() {
  return (
    <div className="w-full bg-white">

      {/* MENU SECTION */}
      <header className="max-w-7xl mx-auto px-5 py-5">
        <div className="flex items-center justify-between gap-5">

          {/* LEFT LOGO */}
          <Link to="/" className="flex items-center shrink-0">
            <img src="/pic/icon.png" alt="" />
          </Link>

          {/* RIGHT MENU */}
          <div className="flex items-center gap-4 md:gap-8">

            <nav className="hidden sm:flex items-center gap-5 md:gap-8 text-xs md:text-sm font-semibold text-gray-700">
              <Link to="/checkout" className="hover:text-red-500">
                Order
              </Link>

              <Link to="/order-review" className="hover:text-red-500">
                Order Review
              </Link>

              <Link to="/manage-inventory" className="hover:text-red-500">
                Manage Inventory
              </Link>
            </nav>

            {/* FOUR ICON BUTTONS */}
            <div className="flex items-center gap-3 md:gap-5">

              <MenuIcon>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="7"/>
                  <path d="m20 20-4-4"/>
                </svg>
              </MenuIcon>

              <MenuIcon>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>
                </svg>
              </MenuIcon>

              <MenuIcon>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 3h2l2.4 12.5a2 2 0 0 0 2 1.5h8.8a2 2 0 0 0 2-1.5L22 7H6"/>
                  <circle cx="10" cy="21" r="1"/>
                  <circle cx="18" cy="21" r="1"/>
                </svg>
              </MenuIcon>

              <MenuIcon>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M20 21a8 8 0 0 0-16 0"/>
                  <circle cx="12" cy="8" r="4"/>
                </svg>
              </MenuIcon>

            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-12">

        {/* CART DETAILS BANNER */}
        <section
          className="relative h-44 md:h-52 rounded-md overflow-hidden bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg,rgba(0,0,0,.78),rgba(0,0,0,.35)),url('/pic/ppic.png')",
          }}
        >
          <div className="px-8 md:px-16">
            <h1 className="text-white text-2xl md:text-3xl font-bold">
              Cart Details
            </h1>

            <p className="text-red-400 text-xs mt-2">
              Home / Cart Details
            </p>
          </div>
        </section>

        {/* CART ITEMS */}
        <section className="py-12 md:py-16">

          <div className="space-y-5 md:space-y-4">

            {cartItems.map((item) => (
              <div
                key={item.id}
                className="grid grid-cols-1 md:grid-cols-[35px_100px_1fr_120px_140px_110px] items-center gap-4 md:gap-5 border-b border-gray-100 pb-5 md:pb-4"
              >

                {/* REMOVE BUTTON */}
                <button className="w-7 h-7 rounded-full bg-gray-600 text-white text-sm flex items-center justify-center hover:bg-red-500">
                  ×
                </button>

                {/* IMAGE */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-md object-cover"
                />

                {/* SERVICE DETAILS */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-800">
                    {item.name}
                  </h3>

                  <p className="text-xs text-gray-400 mt-2">
                    {item.description}
                  </p>
                </div>

                {/* PRICE */}
                <p className="text-sm font-semibold text-gray-600">
                  {item.price}
                </p>

                {/* DATE */}
                <p className="text-xs text-gray-500">
                  {item.date}
                </p>

                {/* PURCHASE BUTTON */}
                <Link
                  to="/checkout"
                  className="bg-[#FF3811] text-white text-xs font-semibold px-5 py-3 rounded-md text-center hover:bg-red-600 transition"
                >
                  Purchase
                </Link>

              </div>
            ))}

          </div>

          {/* BOTTOM LINKS */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8">

            <Link
              to="/"
              className="text-xs text-gray-400 hover:text-red-500"
            >
              ← Continue Shopping
            </Link>

            <button className="text-xs text-gray-400 hover:text-red-500">
              Clear Shopping Cart
            </button>

          </div>

        </section>
      </main>
      <Footer />

    </div>
  );
}