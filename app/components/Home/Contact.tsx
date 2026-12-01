/** @jsxRuntime classic */
/** @jsx React.createElement */
// @ts-ignore React's runtime is available, but its type declarations are missing.
import React from "react";

declare global {
  namespace JSX {
    interface Element {}
    interface IntrinsicElements {
      [elementName: string]: any;
    }
  }
}

const CalendarDays = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M8 2v4M16 2v4M3 10h18" />
    <rect width="18" height="18" x="3" y="4" rx="2" />
  </svg>
);

const PhoneCall = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.57 2.8.7A2 2 0 0 1 22 16.92z" />
  </svg>
);

const MapPin = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const Contact = () => {
  return (
    <section className="w-full px-4 py-12">
      <div className="mx-auto max-w-6xl rounded-xl bg-[#344574] px-8 py-12 shadow-lg">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* Opening Hours */}
          <div className="flex items-center gap-4">
            <CalendarDays size={42} className="shrink-0 text-orange-400" />

            <div>
              <p className="text-sm font-medium text-white">
                We are open monday-friday
              </p>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                7:00 am - 9:00 pm
              </h3>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-4">
            <PhoneCall size={42} className="shrink-0 text-orange-400" />

            <div>
              <p className="text-sm font-medium text-white">
                Have a question?
              </p>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                +2546 251 2658
              </h3>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-center gap-4">
            <MapPin size={42} className="shrink-0 text-orange-400" />

            <div>
              <p className="text-sm font-medium text-white">
                Need a repair? our address
              </p>

              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Liza Street, New York
              </h3>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;