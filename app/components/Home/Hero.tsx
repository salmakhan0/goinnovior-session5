import { Link } from "react-router";

export default function Hero() {
  return (
    // @ts-ignore -- JSX runtime types are supplied by the React integration
    <section
      id="home"
      className="max-w-7xl mx-auto mt-7 mb-6 w-full bg-[#fffdf5] px-4 sm:px-6 lg:px-10 pb-10"
    >
      <div className="relative w-full min-h-112.5 md:min-h-130 rounded-2xl overflow-hidden">

        {/* HERO IMAGE */}
        <div
          className="relative min-h-120 md:min-h-132.5 lg:min-h-137.5 rounded-xl overflow-hidden bg-cover bg-center flex items-center"
          style={{
            backgroundImage:
              "url('/pic/hero.png')",
          }}
        >

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-linear-to-r from-[#101a32]/90 via-[#17243b]/65 to-transparent" />

          {/* CONTENT */}
          <div className="relative z-10 w-full px-7 sm:px-12 md:px-16 lg:px-20 py-16">

            <div className="max-w-xl">

              <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-7">
                Affordable
                <br />
                Price For Car
                <br />
                Servicing
              </h1>

              <p className="text-gray-200 text-sm sm:text-base leading-7 max-w-lg mb-8">
                There Are Many Variations Of Passages Of
                Available, But The Majority Have Suffered
                Alteration In Some Form.
              </p>

              {/* BUTTONS */}
              <div className="flex flex-wrap gap-4">

                <Link
                  to="/services"
                  className="bg-[#e77e82] text-white px-6 py-4 rounded-md font-semibold hover:bg-[#d86670] transition"
                >
                  Discover More
                </Link>

                <Link
                  to="/projects"
                  className="border border-white text-white px-6 py-4 rounded-md font-semibold hover:bg-white hover:text-[#263b5a] transition"
                >
                  Latest Project
                </Link>

              </div>

            </div>
          </div>

          {/* SLIDER ARROWS */}
          <div className="absolute bottom-7 right-7 z-20 flex gap-4">

            <button
              aria-label="Previous slide"
              className="w-12 h-12 rounded-full bg-white/30 text-white text-2xl hover:bg-[#e77e82] transition"
            >
              ←
            </button>

            <button
              aria-label="Next slide"
              className="w-12 h-12 rounded-full bg-[#e77e82] text-white text-2xl hover:bg-[#d86670] transition"
            >
              →
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}