// @ts-nocheck
import { Link } from "react-router";

const services = [
  {
    id: 1,
    title: "Electrical System",
    image: "/pic/pic3.png",
    price: "$20.00",
  },
  {
    id: 2,
    title: "Engine Diagnostics",
    image: "/pic/pic4.png",
    price: "$20.00",
  },
  {
    id: 3,
    title: "Auto Car Repair",
    image: "/pic/pic5.png",
    price: "$20.00",
  },
  {
    id: 4,
    title: "Electrical System",
    image: "/pic/pic6.png",
    price: "$20.00",
  },
  {
    id: 5,
    title: "Engine Diagnostics",
    image: "/pic/pic7.png",
    price: "$20.00",
  },
  {
    id: 6,
    title: "Auto Car Repair",
    image: "/pic/pic8.png",
    price: "$20.00",
  },
];

export default function Service() {
  return (
    <section
      id="service"
      className="w-full bg-[#F8F7F2] px-4 sm:px-6 lg:px-12 xl:px-20 py-16 sm:py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* SECTION HEADER */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-[#D96B65] font-semibold text-base">
            Service
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#354052] mt-3">
            Our Service Area
          </h2>

          <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5">
            The Majority Have Suffered Alteration In Some Form,
            By Injected Humour, Or Randomised Words Which Don't
            Look Even Slightly Believable.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service) => (
            <div key={service.id} className="group">

              {/* IMAGE */}
              <div className="w-full h-50 sm:h-47.5 lg:h-52.5 overflow-hidden rounded-lg">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* TITLE */}
              <h3 className="text-xl font-bold text-[#354052] mt-4">
                {service.title}
              </h3>

              {/* PRICE AND ARROW */}
              <div className="flex items-center justify-between mt-3">
                <p className="text-[#D96B65] font-medium text-base">
                  Price : {service.price}
                </p>

                <Link
                  to="/services"
                  aria-label={`View ${service.title}`}
                  className="text-[#D96B65] text-xl hover:translate-x-2 transition-transform duration-300"
                >
                  →
                </Link>
              </div>

            </div>
          ))}
        </div>

        {/* MORE SERVICES BUTTON */}
        <div className="text-center mt-14">
          <Link
            to="/services"
            className="inline-block border border-[#D96B65] text-[#D96B65] px-8 py-3 rounded-sm hover:bg-[#D96B65] hover:text-white transition-all duration-300"
          >
            More Services
          </Link>
        </div>

      </div>
    </section>
  );
}