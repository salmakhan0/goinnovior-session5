import * as React from "react";
import { Link } from "react-router";

export default function NewService() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-8">

        {/* Banner */}
        <section className="max-w-7xl mx-auto px-5 pt-5">
          <div
            className="relative h-40 md:h-48 rounded-md overflow-hidden bg-cover bg-center flex items-center"
            style={{
              backgroundImage:
                "linear-gradient(90deg,rgba(0,0,0,.8),rgba(0,0,0,.2)),url('/pic/ppic.png')",
            }}
          >
            <h1 className="text-white text-2xl md:text-3xl font-bold px-8 md:px-10">
              Add New Service
            </h1>

            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs px-6 py-2 whitespace-nowrap">
              <Link to="/">Home</Link>
              <span className="mx-2">/</span>
              Service
            </div>
          </div>
        </section>

        {/* Form Area */}
        <section className="max-w-7xl mx-auto px-5 py-12 md:py-16">

          <div className="max-w-4xl mx-auto">

            <form onSubmit={handleSubmit} className="w-full">

              {/* First Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

                <input
                  type="text"
                  placeholder="Service Name"
                  required
                  className="w-full h-14 bg-[#F3F3F3] rounded-md px-5 text-sm text-gray-700 outline-none border border-transparent focus:border-red-400"
                />

                <input
                  type="number"
                  placeholder="Service Price"
                  required
                  className="w-full h-14 bg-[#F3F3F3] rounded-md px-5 text-sm text-gray-700 outline-none border border-transparent focus:border-red-400"
                />

              </div>

              {/* Second Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

                <input
                  type="text"
                  placeholder="Text here"
                  required
                  className="w-full h-14 bg-[#F3F3F3] rounded-md px-5 text-sm text-gray-700 outline-none border border-transparent focus:border-red-400"
                />

                <input
                  type="text"
                  placeholder="Service Type"
                  required
                  className="w-full h-14 bg-[#F3F3F3] rounded-md px-5 text-sm text-gray-700 outline-none border border-transparent focus:border-red-400"
                />

              </div>

              {/* Description */}
              <textarea
                placeholder="Product Description"
                rows={7}
                required
                className="w-full min-h-48 bg-[#F3F3F3] rounded-md px-5 py-5 text-sm text-gray-700 outline-none resize-none border border-transparent focus:border-red-400 mb-7"
              />

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-14 bg-[#FF3811] hover:bg-red-600 text-white font-semibold text-sm rounded-md transition duration-300"
              >
                Submit
              </button>

            </form>

          </div>
        </section>

      </div>
    </div>
  );
}