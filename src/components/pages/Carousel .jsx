import { useState, useEffect } from "react";

const images = [
  {
    src: "https://i.ibb.co/6JWWX2r7/headway-F2-KRf-Qf-Cqw-unsplash.jpg",
    title: "Discover Innovation",
    subtitle: "Explore the future of STEM with us",
    button: true,
  },
  {
    src: "https://i.ibb.co/j9XTMgqw/kenny-eliason-1-a-A2-Fadydc-unsplash.jpg",
    title: "Inspire Teamwork",
    subtitle: "Boost productivity with collaboration",
  },
  {
    src: "https://i.ibb.co/BHxSF4XD/jakob-dalbjorn-cu-KJre3ny-Yc-unsplash.jpg",
    title: "Design With Style",
    subtitle: "Aesthetic meets functionality",
  },
  {
    src: "https://i.ibb.co/rft7mCZ1/pauline-iakovleva-ds3-Iu-SX0-Fys-unsplash.jpg",
    title: "Creative Ideas",
    subtitle: "Turn your imagination into reality",
  },
  {
    src: "https://i.ibb.co/20bnXqw5/marcel-strauss-s-GEk0ucc-HF0-unsplash.jpg",
    title: "Success Stories",
    subtitle: "Get inspired by real-world journeys",
  },
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);

  // Auto slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (autoSlide) {
        nextSlide();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [autoSlide, currentIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full overflow-hidden bg-black">
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * 100}%)`,
        }}
      >
        {images.map((image, index) => (
          <div
            key={index}
            className="w-full flex-shrink-0 h-[500px] sm:h-[600px] relative"
          >
            <img
              src={image.src}
              alt={image.title}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center px-4 text-white">
              <h2 className="text-3xl sm:text-5xl font-bold drop-shadow animate__animated animate__fadeInUp">
                {image.title}
              </h2>
              <p className="text-lg sm:text-xl mt-2 mb-5 drop-shadow animate__animated animate__fadeInUp animate__delay-1s">
                {image.subtitle}
              </p>
              {image.button && (
                <button
                  type="button"
                  className="px-8 py-3 font-semibold border rounded dark:border-white dark:text-white hover:bg-indigo-500 hover:text-white hidden sm:block"
                >
                  JOIN US
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 flex space-x-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index ? "bg-purple-600 scale-125" : "bg-white/50"
            }`}
          ></button>
        ))}
      </div>

      {/* Prev/Next Buttons */}
      {images.length > 1 && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/50 hover:bg-white/70 rounded-full p-2 transition"
          >
            <svg className="w-5 h-5 text-black" viewBox="0 0 6 10" fill="none">
              <path
                d="M5 1 1 5l4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 z-20 bg-white/50 hover:bg-white/70 rounded-full p-2 transition"
          >
            <svg className="w-5 h-5 text-black" viewBox="0 0 6 10" fill="none">
              <path
                d="m1 9 4-4-4-4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </>
      )}
    </div>
  );
};

export default Carousel;
