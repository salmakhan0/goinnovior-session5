
// @ts-nocheck
import { Link } from "react-router";

export default function Signup() {
  return (
    <main className="min-h-screen bg-[#202020] p-2 sm:p-4">
      <div className="mx-auto min-h-[calc(100vh-32px)] max-w-300 bg-white px-5 sm:px-8 md:px-12">

        {/* Navbar */}
        <nav className="flex items-center justify-between py-5 md:py-7">

          {/* Logo */}
          <Link to="/" className="flex flex-col items-center">
           <img src="/pic/icon.png" alt="Logo" className="w-10 h-10 mb-1" />
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-7 text-[13px] text-gray-800">
            <Link to="/order" className="hover:text-[#FF3811]">
              Order
            </Link>
            <Link to="/order-review" className="hover:text-[#FF3811]">
              Order Review
            </Link>
            <Link to="/manage-inventory" className="hover:text-[#FF3811]">
              Manage Inventory
            </Link>
            <Link to="/login" className="hover:text-[#FF3811]">
              Login
            </Link>
          </div>

          {/* Mobile Login */}
          <Link
            to="/login"
            className="text-sm font-medium text-[#FF3811] md:hidden"
          >
            Login
          </Link>
        </nav>

        {/* Login Section */}
        <section className="max-w-5xl mx-auto py-6 md:py-5">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">

            {/* Left Illustration */}
            <div className="flex justify-center items-center order-2 md:order-1">
              <div className="w-full max-w-105">

                <img
                  src="/pic/ppic3.png"
                  alt="Signup Illustration"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Right Signup Form */}
            <div className="order-1 md:order-2 flex justify-center">

              <div className="w-full max-w-107.5 border border-gray-200 rounded-sm px-6 py-7 sm:px-8 sm:py-8">

                <h1 className="text-2xl font-bold text-center mb-7 text-gray-800">
                  Sign Up
                </h1>

                <form className="space-y-5">

                  {/* Name */}
                  <div>
                    <label className="block text-gray-800 font-medium mb-2">
                      Name
                    </label>

                    <input
                      type="text"
                      placeholder="Your name"
                      required
                      className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 bg-white outline-none focus:border-[#FF3811]"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block  text-gray-800 font-medium mb-2">
                      Email
                    </label>

                    <input
                      type="email"
                      placeholder="Your email"
                      required
                      className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 bg-white outline-none focus:border-[#FF3811]"
                    />
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block  text-gray-800 font-medium mb-2">
                      Confirm Password
                    </label>

                    <input
                      id="signup-password"
                      type="password"
                      placeholder="Your password"
                      required
                      minLength={6}
                      className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 bg-white outline-none focus:border-[#FF3811]"
                    />

                    <label className="flex items-center gap-2 mt-2 text-xs text-gray-500 cursor-pointer">
                      <input
                        type="checkbox"
                        onChange={(event: { currentTarget: HTMLInputElement }) => {
                          const password = event.currentTarget.form?.querySelector<HTMLInputElement>("#signup-password");
                          if (password) {
                            password.type = event.currentTarget.checked ? "text" : "password";
                          }
                        }}
                        className="accent-[#FF3811]"
                      />
                      Show password
                    </label>
                  </div>

                  {/* Signup Button */}
                  <button
                    type="submit"
                    className="w-full bg-[#FF3811] hover:bg-red-600 text-white font-semibold py-3 rounded-md text-sm transition duration-300"
                  >
                    Sign Up
                  </button>

                </form>

                {/* Social Login */}
                <div className="mt-5">

                  <p className="text-center text-sm text-gray-600 mb-4">
                    Or Sign Up with
                  </p>

                  <div className="flex justify-center items-center gap-4">

                    <button
                      type="button"
                      aria-label="Facebook"
                      className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-blue-600 hover:bg-gray-200"
                    >
                      <span className="text-lg font-bold">f</span>
                    </button>

                    <button
                      type="button"
                      aria-label="LinkedIn"
                      className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-blue-600 hover:bg-gray-200"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="currentColor"
                      >
                        <path d="M5.2 7.2H2.1V21h3.1V7.2ZM3.7 2A1.8 1.8 0 1 0 3.7 5.6 1.8 1.8 0 0 0 3.7 2ZM21.9 13.2c0-4.2-2.2-6.1-5.2-6.1a4.5 4.5 0 0 0-4.1 2.2V7.2H9.5V21h3.1v-6.8c0-1.8.3-3.5 2.5-3.5 2.2 0 2.2 2 2.2 3.6V21h3.1l1.5-7.8Z"/>
                      </svg>
                    </button>

                    <button
                      type="button"
                      aria-label="Google"
                      className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center text-sm font-bold text-red-500 hover:bg-gray-200"
                    >
                      G
                    </button>

                  </div>
                </div>

                {/* Login Link */}
                <p className="text-center text-sm text-gray-500 mt-7">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="text-[#FF3811] font-semibold hover:underline"
                  >
                    Login
                  </Link>
                </p>

              </div>
            </div>

          </div>
        </section>
      </div>
    </main>
  );
}
