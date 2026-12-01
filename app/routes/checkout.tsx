
// @ts-nocheck

import { useNavigate, Link } from "react-router";

type FormSubmitEvent = { preventDefault(): void };

export default function Checkout() {
  const navigate = useNavigate();

  const handleSubmit = (e: FormSubmitEvent) => {
    e.preventDefault();
    navigate("/signup");
  };

  return (
    <main className="w-full bg-white text-gray-900">

      {/* Banner */}
      <section className="max-w-7xl mx-auto px-5 pt-5">
        <div
          className="relative h-37.5 md:h-47.5 rounded-md overflow-hidden bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "linear-gradient(90deg,rgba(0,0,0,.8),rgba(0,0,0,.25)),url('/pic/ppic.png')",
          }}
        >
          <h1 className="text-white text-2xl md:text-3xl font-bold px-8">
            Check Out
          </h1>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-red-500 text-white px-7 py-2 text-xs whitespace-nowrap">
            <Link to="/">Home</Link>
            <span className="mx-2">/</span>
            Checkout
          </div>
        </div>
      </section>

      {/* Checkout Form */}
      <section className="max-w-7xl mx-auto px-5 py-10 md:py-12">
        <div className="max-w-4xl mx-auto bg-[#F4F4F4] rounded-md p-5 md:p-8 lg:p-10">

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="text"
                placeholder="First Name"
                required
                className="w-full bg-white rounded-md px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-red-500"
              />

              <input
                type="text"
                placeholder="Last Name"
                required
                className="w-full bg-white rounded-md px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <input
                type="tel"
                placeholder="Your Phone"
                required
                className="w-full bg-white rounded-md px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-red-500"
              />

              <input
                type="email"
                placeholder="Your Email"
                required
                className="w-full bg-white rounded-md px-4 py-3 text-xs outline-none focus:ring-1 focus:ring-red-500"
              />
            </div>

            <textarea
              placeholder="Your Message"
              rows={7}
              required
              className="w-full bg-white rounded-md px-4 py-4 text-xs outline-none resize-none focus:ring-1 focus:ring-red-500 mb-4"
            />

            <button
              type="submit"
              className="w-full bg-[#FF3811] hover:bg-red-600 text-white font-semibold text-xs py-3 rounded-md transition"
            >
              Order Confirm
            </button>

          </form>
        </div>
      </section>

    </main>
  );
}
