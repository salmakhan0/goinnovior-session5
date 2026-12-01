
// @ts-nocheck — React type declarations are missing in this project.
import { useState } from "react";
import { Link } from "react-router";
import {
  ArrowRight,
  FileText,
  Play,
  Wrench,
  ChevronRight,
} from "lucide-react";

const services = [
  <Link to="/new-service"className="text-red-500 hover:text-red-600">Full Car Repair</Link> ,
  "Engine Repair",
  "Automatic Services",
  "Engine Oil Change",
  "Battery Charge",
];

const features = [
  "Instant Car Services",
  "24/7 Quality Service",
  "Easy Customer Service",
  "Quality Cost Service",
];

export default function ServiceDevices() {
  const [activeService, setActiveService] = useState("Full Car Repair");

  return (
    <main className="w-full bg-white text-gray-900">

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
            Service Details
          </h1>

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs px-6 py-2 whitespace-nowrap">
            <Link to="/">Home</Link>
            <span className="mx-2">/</span>
            Service Details
          </div>
        </div>
      </section>

      {/* Main Section */}
      <section className="max-w-7xl mx-auto px-5 py-10 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">

          {/* Left Side */}
          <div className="lg:col-span-2 min-w-0">

            {/* Main Image */}
            <img
              src="/pic/ppic1.png"
              alt="Car engine service"
              className="w-full h-55 sm:h-70 md:h-82.5 object-cover rounded-md"
            />

            {/* Title */}
            <h2 className="text-xl font-bold mt-5 mb-3">
              {activeService === "Full Car Repair"
                ? "Unique Car Engine Service"
                : activeService}
            </h2>

            {/* Description */}
            <p className="text-gray-500 text-xs leading-6">
              There Are Many Variations Of Passages Of Lorem Ipsum
              Available, But The Majority Have Suffered Alteration In
              Some Form, By Injected Humour, Or Randomised Words Which
              Don't Look Even Slightly Believable. You Are Going To Use
              A Passage Of Lorem Ipsum, You Need To Be Sure There Isn't
              Anything Embarrassing Hidden In The Middle Of Text.
            </p>

            <p className="text-gray-500 text-xs leading-6 mt-3">
              It Is A Long Established Fact That A Reader Will Be
              Distracted By The Readable Content Of A Page When Looking
              At Its Layout. The Point Of Using Lorem Ipsum Is That It
              Has A More-Or-Less Normal Distribution Of Letters.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">

              {features.map((feature) => (
                <div
                  key={feature}
                  className="bg-gray-100 rounded-md p-5 border-t border-red-500 min-h-25"
                >
                  <h3 className="font-bold text-sm mb-2">
                    {feature}
                  </h3>

                  <p className="text-gray-500 text-[11px] leading-5">
                    It Uses A Dictionary Of Over 200 Latin Words,
                    Combined With A Model Sentence Structures.
                  </p>
                </div>
              ))}

            </div>

            {/* More Description */}
            <p className="text-gray-500 text-xs leading-6 mt-6">
              There Are Many Variations Of Passages Of Lorem Ipsum
              Available, But The Majority Have Suffered Alteration In
              Some Form, By Injected Humour, Or Randomised Words Which
              Don't Look Even Slightly Believable.
            </p>

            {/* Steps */}
            <h2 className="text-xl font-bold mt-7 mb-3">
              3 Simple Steps To Process
            </h2>

            <p className="text-gray-500 text-xs leading-6 mb-6">
              There Are Many Variations Of Passages Of Lorem Ipsum
              Available, But The Majority Have Suffered Alteration In
              Some Form.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

              {["STEP ONE", "STEP TWO", "STEP THREE"].map(
                (step, index) => (
                  <div
                    key={step}
                    className="border border-gray-100 rounded-lg p-5 text-center hover:border-red-400 transition"
                  >
                    <div className="w-10 h-10 mx-auto rounded-full bg-red-100 flex items-center justify-center mb-3">
                      <span className="w-7 h-7 bg-red-500 rounded-full text-white text-xs font-bold flex items-center justify-center">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-bold text-xs mb-2">
                      {step}
                    </h3>

                    <p className="text-gray-500 text-[10px] leading-5">
                      It Uses A Dictionary Of Over 200 Latin Words.
                    </p>
                  </div>
                )
              )}

            </div>

            {/* Video Section */}
            <div className="relative mt-7 rounded-md overflow-hidden group">
              <img
                src="/pic/ppic2.png"
                alt="Car service video"
                className="w-full h-50 md:h-65 object-cover"
              />

              <button
                aria-label="Play service video"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full border-2 border-red-500 bg-black/50 text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition"
              >
                <Play size={24} fill="currentColor" />
              </button>
            </div>

          </div>

          {/* Right Sidebar */}
          <aside className="space-y-5">

            {/* Services Menu */}
            <div className="bg-gray-100 p-5 rounded-md">
              <h3 className="font-bold text-lg mb-4">
                Services
              </h3>

              <div className="space-y-2">
                {services.map((service) => (
                  <button
                    key={service}
                    onClick={() => setActiveService(service)}
                    className={`w-full flex items-center justify-between px-3 py-3 rounded-sm text-xs font-semibold transition ${
                      activeService === service
                        ? "bg-red-500 text-white"
                        : "bg-white text-gray-800 hover:bg-red-500 hover:text-white"
                    }`}
                  >
                    {service}
                    <ArrowRight size={14} />
                  </button>
                ))}
              </div>
            </div>

            {/* Download */}
            <div className="bg-[#151515] text-white p-5 rounded-md">
              <h3 className="font-bold mb-4">
                Download
              </h3>

              {["Our Brochure", "Company Details"].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between mb-3 last:mb-0"
                >
                  <div className="flex items-center gap-2">
                    <FileText size={17} />

                    <div>
                      <h4 className="text-xs font-semibold">
                        {item}
                      </h4>
                      <p className="text-[10px] text-gray-400">
                        Download
                      </p>
                    </div>
                  </div>

                  <button
                    aria-label={`Download ${item}`}
                    className="bg-red-500 p-2 hover:bg-red-600"
                  >
                    <ArrowRight size={15} />
                  </button>
                </div>
              ))}
            </div>

            {/* Help Card */}
            <div className="bg-[#151515] text-white p-6 rounded-md text-center">
              <div className="flex justify-center mb-3">
                <Wrench size={38} className="text-red-500" />
              </div>

              <h3 className="font-bold text-lg mb-3">
                Car Doctor
              </h3>

              <h4 className="text-sm font-bold mb-4">
                Need Help? We Are Here
                <br />
                To Help You
              </h4>

              <div className="bg-white text-gray-800 rounded-md p-4">
                <h4 className="font-bold text-sm">
                  <span className="text-red-500">Car Doctor</span> Special
                </h4>

                <p className="text-xs text-gray-500 mt-1">
                  Save up to <span className="text-red-500 font-bold">60% off</span>
                </p>

                <Link
                  to="/appointment"
                  className="inline-block bg-red-500 text-white text-xs px-5 py-2 mt-3 rounded-sm hover:bg-red-600"
                >
                  Get A Quote
                </Link>
              </div>
            </div>

            {/* Price */}
            <div>
              <h2 className="text-xl font-bold mb-4">
                Price $250.00
              </h2>

             <Link
  to="/checkout"
  className="w-full bg-red-500 text-white text-sm font-semibold py-3 rounded-sm flex items-center justify-center gap-2 hover:bg-red-600 transition"
>
  Proceed Checkout
  <ChevronRight size={16} />
</Link>
            </div>

          </aside>
        </div>
      </section>
    </main>
  );
}
