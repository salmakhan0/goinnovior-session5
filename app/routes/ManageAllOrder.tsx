import * as React from "react";
import { Link } from "react-router";
import Footer from "../components/shared/Footer"; 

const initialOrders = [
  {
    id: 1,
    name: "Maruthi Kit Top",
    description: "Car repair service",
    email: "info@gmail.com",
    date: "22-10-2022",
    image: "/pic/cart4.png",
    status: "Approved",
  },
  {
    id: 2,
    name: "Maruthi Kit Top",
    description: "Car maintenance service",
    email: "info@gmail.com",
    date: "22-10-2022",
    image: "/pic/cart5.png",
    status: "Approved",
  },
  {
    id: 3,
    name: "Maruthi Kit Top",
    description: "Professional car service",
    email: "info@gmail.com",
    date: "22-10-2022",
    image: "/pic/cart6.png",
    status: "Approved",
  },
];

export default function ManageAllOrders() {
  const [orders, setOrders] = React.useState(initialOrders);

  const removeOrder = (id: number) => {
    setOrders((previous) =>
      previous.filter((order) => order.id !== id)
    );
  };

  const updateStatus = (id: number, status: string) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === id ? { ...order, status } : order
      )
    );
  };

  return (
    <div className="w-full bg-white">

      {/* Top Menu */}
      <header className="w-full bg-white">
        <div className="max-w-7xl mx-auto px-5 md:px-10 py-5
          flex flex-col md:flex-row items-center justify-between gap-5">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-3xl text-red-500">✥</span>
            <div>
              <h2 className="text-xl font-bold text-[#151515]">
                Car Doctor
              </h2>
              <p className="text-[9px] text-gray-500">
                Car Repair Service
              </p>
            </div>
          </Link>

          {/* Menu */}
          <nav className="flex flex-wrap items-center justify-center gap-5 md:gap-8">
            <Link to="/cart-details"
              className="text-sm font-medium text-gray-700 hover:text-red-500">
              Order
            </Link>

            <Link to="/manage-all-orders"
              className="text-sm font-medium text-gray-700 hover:text-red-500">
              Order Review
            </Link>

            <Link to="/service-details"
              className="text-sm font-medium text-gray-700 hover:text-red-500">
              Manage Inventory
            </Link>

            {/* Four Icon Buttons */}
            <div className="flex items-center gap-4 text-gray-700">
              <button type="button" aria-label="Search">⌕</button>
              <button type="button" aria-label="User">♙</button>
              <button type="button" aria-label="Cart">♡</button>
              <button type="button" aria-label="Menu">▣</button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Banner */}
      <main className="max-w-7xl mx-auto px-5 md:px-10">

        <section
          className="relative h-44 md:h-56 rounded-md overflow-hidden
          bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg,rgba(0,0,0,.85),rgba(0,0,0,.25)),url('/pic/ppic.png')",
          }}
        >
          <div className="px-8 md:px-12">
            <h1 className="text-white text-2xl md:text-3xl font-bold">
              Manage All Orders
            </h1>

            <p className="text-red-400 text-xs mt-2">
              Home / Manage All Orders
            </p>
          </div>
        </section>

        {/* Orders List */}
        <section className="py-12 md:py-16">

          <div className="space-y-7">

            {orders.map((order) => (
              <div
                key={order.id}
                className="grid grid-cols-1 md:grid-cols-[35px_1fr_1fr_1fr_150px]
                items-center gap-4 md:gap-6"
              >

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() => removeOrder(order.id)}
                  aria-label="Remove order"
                  className="w-8 h-8 rounded-full bg-[#737373]
                  text-white flex items-center justify-center
                  hover:bg-red-500 transition"
                >
                  ×
                </button>

                {/* Product */}
                <div className="flex items-center gap-4">
                  <img
                    src={order.image}
                    alt={order.name}
                    className="w-20 h-20 rounded-md object-cover"
                  />

                  <div>
                    <h3 className="text-sm font-semibold text-gray-700">
                      {order.name}
                    </h3>
                    <p className="text-xs text-gray-400 mt-2">
                      {order.description}
                    </p>
                  </div>
                </div>

                {/* Order Information */}
                <div className="text-sm text-gray-500 md:text-center">
                  <p>Order Information</p>
                </div>

                {/* Date */}
                <div className="text-sm text-gray-500 md:text-center">
                  {order.date}
                </div>

                {/* Status */}
                <div className="md:text-right">
                  <select
                    value={order.status}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
                    className="border border-gray-300 rounded-md
                    px-3 py-2 text-xs text-green-600
                    outline-none bg-white w-full md:w-auto"
                  >
                    <option value="Approved">Approved</option>
                    <option value="Pending">Pending</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

              </div>
            ))}

            {orders.length === 0 && (
              <p className="text-center text-gray-500 py-10">
                No orders available.
              </p>
            )}

          </div>

        </section>
      </main>

      {/* Existing Footer */}
      <Footer />

    </div>
  );
}

