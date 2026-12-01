// @ts-nocheck
import { Link } from "react-router";

export default function About() {
  return (
    <section className="w-full bg-[#F8F7F2] px-4 sm:px-6 lg:px-12 xl:px-20 py-16 md:py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

        {/* LEFT SIDE - IMAGES */}
        <div className="relative w-full max-w-137.5 mx-auto h-105 sm:h-125">

          {/* Main Image */}
          <div className="absolute top-0 left-0 w-[75%] h-[85%] overflow-hidden rounded-md">
            <img
              src="/pic/pic1.png"
              alt="Professional mechanic"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Second Image */}
          <div className="absolute bottom-0 right-0 w-[55%] h-[55%] overflow-hidden rounded-md border-8 border-[#F8F7F2]">
            <img
              src="/pic/pic2.png"
              alt="Automotive equipment"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

        {/* RIGHT SIDE - CONTENT */}
        <div className="w-full">

          <span className="text-[#D96B65] text-base sm:text-lg font-semibold">
            About Us
          </span>

          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#354052] leading-tight">
            We are qualified
            <br className="hidden sm:block" />
            &amp; of experience
            <br className="hidden sm:block" />
            in this field
          </h2>

          <p className="mt-7 text-gray-500 text-sm sm:text-base leading-7">
            There Are Many Variations Of Passages Of Lorem Ipsum
            Available, But The Majority Have Suffered Alteration
            In Some Form, By Injected Humour, Or Randomised Words
            Which Don't Look Even Slightly Believable.
          </p>

          <p className="mt-5 text-gray-500 text-sm sm:text-base leading-7">
            The Majority Have Suffered Alteration In Some Form,
            By Injected Humour, Or Randomised Words Which Don't
            Look Even Slightly Believable.
          </p>

          {/* BUTTON */}
          <Link
            to="/about"
            className="inline-flex items-center justify-center mt-7 px-7 py-3.5 bg-[#D96B65] text-white font-semibold text-sm rounded-sm hover:bg-[#bd5751] transition-all duration-300"
          >
            Get More Info
          </Link>

        </div>

      </div>
    </section>
  );
}