import React from "react";

const SpeakersSection = () => {
  return (
    <section
      className="relative  overflow-hidden bg-indigo-600 bg-cover object-top bg-center min-h-[450px] flex items-center px-8 py-16 -mt-2"
      style={{
        backgroundImage:
          "linear-gradient(rgba(49, 46, 129, 0.8), rgba(49, 46, 129, 0.8)), url('https://i.ibb.co/b5N1TnpC/lance-anderson-6-UXp-RNB-O-I-unsplash.jpg')",
      }}
    >
      <div className="container mx-auto">
        <div className="-mx-4 flex flex-wrap items-center">
          {/* Left Text Content */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="text-center lg:text-left">
              <div className="mb-10 lg:mb-0">
                <h1 className="mt-0 mb-3 text-3xl font-bold leading-tight text-white sm:text-4xl md:text-[40px]">
                 SPEAKERS
                </h1>
                <p className="w-full text-base font-medium leading-relaxed text-white sm:text-lg">
                  Get started instantly with no backend configuration.
                </p>
              </div>
            </div>
          </div>

          {/* Right Button */}
          <div className="w-full px-4 lg:w-1/2">
            <div className="text-center lg:text-right">
              {/* <a
                href="#"
                className="font-semibold rounded-lg inline-flex items-center justify-center bg-white py-4 px-9 hover:bg-opacity-90"
              >
                Create Your First Form
              </a> */}
            </div>
          </div>
        </div>
      </div>

      {/* SVG Decorations */}
      <span className="absolute top-0 right-0 -z-10">
        <svg width="388" height="250" viewBox="0 0 388 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            opacity="0.05"
            d="M203 -28.5L0 250.5H881.5V-28.5H203Z"
            fill="url(#paint0_linear_971_6910)"
          />
          <defs>
            <linearGradient id="paint0_linear_971_6910" x1="60.5" y1="111" x2="287" y2="111" gradientUnits="userSpaceOnUse">
              <stop offset="0.52" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="absolute top-0 right-0 -z-10">
        <svg width="324" height="250" viewBox="0 0 324 220" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            opacity="0.05"
            d="M203 -28.5L0 250.5H881.5V-28.5H203Z"
            fill="url(#paint0_linear_971_6911)"
          />
          <defs>
            <linearGradient id="paint0_linear_971_6911" x1="60.5" y1="111" x2="287" y2="111" gradientUnits="userSpaceOnUse">
              <stop offset="0.52" stopColor="white" />
              <stop offset="1" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </span>

      <span className="absolute top-4 left-4 -z-10">
        <svg width="43" height="56" viewBox="0 0 43 56" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g opacity="0.5" fill="white">
            {[...Array(5)].map((_, row) =>
              [...Array(4)].map((_, col) => (
                <circle
                  key={`${row}-${col}`}
                  cx={(col * 13.166) + 1.5}
                  cy={(row * 13.166) + 1.5}
                  r="1.5"
                  transform="rotate(90)"
                />
              ))
            )}
          </g>
        </svg>
      </span>
    </section>
  );
};

export default SpeakersSection;
