import { useState } from "react";
import { Star, StarHalf } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Sophia Brown",
    text: "This is the best event I had ever joined. The most exciting thing is the speakers are so experienced and helpful. The decoration was also excellent. In one word: 'Just Awesome'.",
    image: "https://i.ibb.co/Y41vCn1f/2326548-1364x2048-phone-hd-lisa-blackpink-wallpaper-photo.jpg",
    rating: 4.5,
  },
  // Add more testimonials here
];

const slideVariants = {
  initial: (direction) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
  }),
  animate: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: (direction) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    transition: { duration: 0.4, ease: "easeIn" },
  }),
};

const TestimonialSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const handleSelect = (index) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section
      className="bg-cover bg-center bg-no-repeat py-12 px-4 sm:px-6 md:px-10 lg:px-16 text-white"
      style={{
        backgroundImage: "url('https://i.ibb.co/20bnXqw5/marcel-strauss-s-GEk0ucc-HF0-unsplash.jpg')",
      }}
    >
      <div className="bg-purple-900/80 backdrop-brightness-75 rounded-2xl max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 sm:gap-10 px-4 sm:px-6 py-10 sm:py-14 overflow-hidden">
        {/* Left Column: Thumbnails */}
        <motion.div
          className="w-full lg:w-1/3 flex flex-col items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="uppercase font-semibold text-lg sm:text-xl tracking-wide text-center lg:text-left">
            Testimonials
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
            {testimonials.map((testimonial, index) => (
              <motion.img
                key={index}
                src={testimonial.image}
                alt={testimonial.name}
                onClick={() => handleSelect(index)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 object-cover rounded-full cursor-pointer border-4 transition-all duration-300 ${
                  activeIndex === index
                    ? "border-yellow-400 scale-105"
                    : "border-white/30"
                }`}
              />
            ))}
          </div>
        </motion.div>

        {/* Middle Column: Text & Rating */}
        <div className="flex-1 relative min-h-[240px] flex items-center justify-center text-center lg:text-left">
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              variants={slideVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              custom={direction}
              className="absolute w-full px-2 sm:px-4"
            >
              <p className="italic mb-4 text-base sm:text-lg md:text-xl leading-relaxed max-w-xl mx-auto lg:mx-0">
                "{activeTestimonial.text}"
              </p>
              <div className="flex justify-center lg:justify-start items-center mb-2">
                {[...Array(Math.floor(activeTestimonial.rating))].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-yellow-400"
                  />
                ))}
                {activeTestimonial.rating % 1 !== 0 && (
                  <StarHalf className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                )}
              </div>
              <p className="font-bold text-lg sm:text-xl md:text-2xl">
                {activeTestimonial.name}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Column: Large Image */}
        <motion.div
          className="flex justify-center items-center w-full lg:w-1/3"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.img
            key={activeTestimonial.image}
            src={activeTestimonial.image}
            alt={activeTestimonial.name}
            className="w-44 h-44 sm:w-60 sm:h-60 md:w-72 md:h-72 object-cover rounded-2xl shadow-lg border-4 border-white/80"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;
