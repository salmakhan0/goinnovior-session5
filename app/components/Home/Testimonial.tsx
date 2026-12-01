
// @ts-nocheck - React runtime is installed, but its type declarations are missing.
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Awlad Hossain",
    profession: "Businessman",
    image: "/pic/test1.png",
    review:
      "There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don't Look Even Slightly Believable.",
  },
  {
    name: "Jannatul Islam",
    profession: "Web Designer",
    image: "/pic/test2.png",
    review:
      "There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don't Look Even Slightly Believable.",
  },
  {
    name: "Imran Hossain",
    profession: "Graphic Designer",
    image:"/pic/test1.png",
    review:
      "There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don't Look Even Slightly Believable.",
  },
  {
    name: "Nishi Akter",
    profession: "Web Developer",
    image: "/pic/test2.png",
    review:
      "There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don't Look Even Slightly Believable.",
  },
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + 2 >= testimonials.length ? 0 : prev + 2
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - 2 < 0 ? testimonials.length - 2 : prev - 2
    );
  };

  const visibleTestimonials = testimonials.slice(
    currentIndex,
    currentIndex + 2
  );

  return (
    <section className="w-full bg-white py-16 px-5 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-10">
          <p className="text-orange-500 text-xs font-semibold mb-2">
            Testimonial
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            What Customer Says
          </h2>

          <p className="text-gray-400 text-[11px] leading-5 max-w-md mx-auto">
            The Majority Have Suffered Alteration In Some Form, By Injected
            Humour, Or Randomised Words Which Don't Look Even Slightly
            Believable.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="relative px-0 md:px-2">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {visibleTestimonials.map((item) => (
              <div
                key={item.name}
                className="relative bg-white border border-gray-100 rounded-xl p-5 md:p-6 shadow-sm min-h-47.5"
              >
                {/* Student Info */}
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-gray-100"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-gray-800">
                      {item.name}
                    </h3>

                    <p className="text-xs text-gray-500 mt-0.5">
                      {item.profession}
                    </p>
                  </div>
                </div>

                {/* Quote Icon */}
                <Quote
                  size={35}
                  fill="#ffd8d2"
                  stroke="#ffd8d2"
                  className="absolute top-5 right-7 rotate-180"
                />

                {/* Review */}
                <p className="text-[10px] leading-4.5 text-gray-500 mb-3">
                  {item.review}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={12}
                      fill="#ff7a1a"
                      stroke="#ff7a1a"
                    />
                  ))}
                </div>
              </div>
            ))}

          </div>

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous testimonials"
            className="absolute -left-3 md:-left-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-gray-100 text-gray-500 hover:bg-orange-500 hover:text-white transition flex items-center justify-center shadow-sm"
          >
            <ChevronLeft size={17} />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            aria-label="Next testimonials"
            className="absolute -right-3 md:-right-5 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition flex items-center justify-center shadow-sm"
          >
            <ChevronRight size={17} />
          </button>

        </div>
      </div>
    </section>
  );
}
