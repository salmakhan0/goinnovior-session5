// @ts-nocheck React and JSX runtime type declarations are not installed in this project.
import { useState } from "react";
import { Link } from "react-router";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto min-h-[calc(100vh-32px)] max-w-300 bg-white px-5 sm:px-8 md:px-12">
        {/* Navbar */}
        <nav className="flex items-center justify-between py-5 md:py-7">
          <Link to="/" className="flex flex-col items-center">
            <img src="/pic/icon.png" alt="Logo" className="w-10 h-10 mb-1" />
          </Link>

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

          <Link
            to="/login"
            className="text-sm font-medium text-[#FF3811] md:hidden"
          >
            Login
          </Link>
        </nav>

        {/* Login Section */}
        <section className="max-w-6xl mx-auto px-5 py-8 md:py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-8 md:gap-12">
            {/* Left Illustration */}
            <div className="flex justify-center items-center order-2 md:order-1">
              <div className="w-full max-w-105">
                <img
                  src="/pic/ppic3.png"
                  alt="Login Illustration"
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Right Login Form */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="w-full max-w-107.5 border border-gray-200 rounded-md px-6 py-8 md:px-9 md:py-9">
                <h1 className="text-2xl font-bold text-center mb-7 text-gray-800">
                  Login
                </h1>

                <form
                  className="space-y-5"
                  onSubmit={(e: { preventDefault: () => void }) => {
                    e.preventDefault();
                  }}
                >
                  {/* Email */}
                  <div>
                    <label className="block text-sm text-gray-800 font-medium mb-2">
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
                    <label className="block text-sm text-gray-800 font-medium mb-2">
                      Password
                    </label>
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Your password"
                      required
                      minLength={6}
                      className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm text-gray-800 placeholder:text-gray-400 bg-white outline-none focus:border-[#FF3811]"
                    />

                    <label className="flex items-center gap-2 mt-2 text-xs text-gray-500 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={(e: { target: { checked: boolean } }) =>
                          setShowPassword(e.target.checked)
                        }
                        className="accent-[#FF3811]"
                      />
                      Show password
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#FF3811] hover:bg-red-600 text-white font-semibold py-3 rounded-md text-sm transition duration-300"
                  >
                    Sign In
                  </button>
                </form>

                {/* Social Login */}
                <div className="mt-5">
                  <p className="text-center text-sm text-gray-600 mb-4">
                    Or Sign In with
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
                      <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
                        <path d="M5.2 7.2H2.1V21h3.1V7.2ZM3.7 2A1.8 1.8 0 1 0 3.7 5.6 1.8 1.8 0 0 0 3.7 2ZM21.9 13.2c0-4.2-2.2-6.1-5.2-6.1a4.5 4.5 0 0 0-4.1 2.2V7.2H9.5V21h3.1v-6.8c0-1.8.3-3.5 2.5-3.5 2.2 0 2.2 2 2.2 3.6V21h3.1l1.5-7.8Z" />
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

                <p className="text-center text-sm text-gray-500 mt-7">
                  Don't have an account?{" "}
                  <Link
                    to="/signup"
                    className="text-[#FF3811] font-semibold hover:underline"
                  >
                    Sign Up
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

