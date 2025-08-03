import { useState, useEffect } from 'react';

const images = [
  'https://i.ibb.co/n80Kf8X6/ivan-kazlouskij-u2-TMx-Wowy-E8-unsplash.jpg',
  'https://i.ibb.co/4wv04wgn/mira-kireeva-2-Fsc8-ICRGb-M-unsplash.jpg',
  'https://i.ibb.co/DP5GDxSY/sumaid-pal-singh-bakshi-s-JKGjk3-Pb4-M-unsplash.jpg',
];

const AboutTheEvent = () => {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="bg-[#f9fafb] py-12 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center">
        
        {/* Image Carousel */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-full h-[260px] sm:h-[350px] md:h-[430px] lg:h-[400px] rounded-xl overflow-hidden shadow-lg transition-all duration-700">
            <img
              src={images[currentImage]}
              alt="Event"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Text Content */}
        <div className="w-full md:w-1/2 space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">About The Event</h2>
            <p className="text-gray-600 text-sm leading-relaxed">
              Dive deep into Google's Material Design principles. Whether you're a designer or just curious, this event helps you explore the evolving digital design world and how it shapes user experiences.
            </p>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 hover:shadow-md transition">
              <h3 className="text-base font-semibold text-indigo-700 mb-1">Who We Are</h3>
              <p className="text-sm text-gray-600">
                A global community of passionate designers committed to learning, sharing, and innovating together.
              </p>
            </div>

            <div className="bg-white border border-gray-100 rounded-lg shadow-sm p-4 hover:shadow-md transition">
              <h3 className="text-base font-semibold text-indigo-700 mb-1">Our Mission</h3>
              <p className="text-sm text-gray-600">
                To build a worldwide network of creatives that share knowledge and shape future design trends through collaboration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutTheEvent;
