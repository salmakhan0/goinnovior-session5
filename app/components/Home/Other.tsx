
// @ts-nocheck

const teamMembers = [
  {
    name: "Car Engine Plug",
    role: "Engine Expert",
    image: "/pic/team1.png",
  },
  {
    name: "Car Engine Plug",
    role: "Engine Expert",
    image: "/pic/team2.png",
  },
  {
    name: "Car Engine Plug",
    role: "Engine Expert",
    image:"/pic/team3.png",
  },
];

const features = [
  { icon: "/pic/icon1.png", title: "Expert Team" },
  { icon: "/pic/icon2.svg", title: "Timely Delivery" },
  { icon: "/pic/icon3.svg", title: "24/7 Support" },
  { icon: "/pic/icon4.svg", title: "Best Equipment" },
  { icon: "/pic/icon5.svg", title: "100% Guranty" },
  { icon: "/pic/icon6.svg", title: "Timely Delivery" },
];


export default function Other() {
  return (
    <div className="w-full bg-[#F8FAFC] text-gray-700">

      {/* TEAM SECTION */}
      <section className="px-5 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-sm text-rose-400 mb-2">Team</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-700">
              Meet Our Team
            </h2>
            <p className="text-sm text-gray-400 mt-4 max-w-xl mx-auto">
              The majority have suffered alteration in some form,
              by injected humour, or randomised words.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="text-center group"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                  />
                </div>

                <h3 className="font-semibold mt-4 text-lg">
                  {member.name}
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  {member.role}
                </p>

                <div className="flex justify-center gap-3 mt-3 text-sky-500">
                  <span>●</span>
                  <span>●</span>
                  <span>●</span>
                  <span className="text-pink-500">●</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-5 py-16">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-12">
            <p className="text-sm text-rose-400 mb-2">
              Core Features
            </p>
            <h2 className="text-3xl md:text-4xl font-bold">
              Why Choose Us
            </h2>
            <p className="text-sm text-gray-400 mt-4 max-w-xl mx-auto">
              We provide the best service with professional
              support and quality equipment.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`rounded-xl p-6 text-center transition duration-300 hover:-translate-y-2 ${
                  index === 1
                    ? "bg-[#E97979] text-white shadow-lg"
                    : "bg-white hover:bg-rose-50"
                }`}
              >
               <div className="mb-4 flex justify-center">
                 <img
                   src={feature.icon}
                   alt={feature.title}
                   className="w-10 h-10 object-contain"
                 />
               </div>
               <p className="font-semibold">{feature.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}