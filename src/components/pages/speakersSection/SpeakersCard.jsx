

const testimonials = [
  {
    img: "https://i.ibb.co/d4GPsbcZ/Alexander-N-Andrews.jpg",
    quote:
      "“Alexander N. Andrews is a seasoned leadership expert, author of UNLIKE A BOSS, and keynote speaker. He specializes in fostering people-first cultures that drive organizational success.”",
    name: "Alexander N. Andrews",
    title: "Leadership Expert",
  },
  {
    img: "https://i.ibb.co/jPrgRfb8/Bramantio-Bramantio.webp",
    quote:
      "“Author and keynote speaker, Bramantio champions people-first leadership, fostering inclusive and high-performing team cultures.”",
    name: "Bramantio Jahan",
    title: "UI Designer, Speaker",
  },
];

const TestimonialCard = ({ img, quote, name, title }) => (
  <figure className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row transition hover:shadow-xl duration-300">
    <img
      className="w-full md:w-48 h-64 md:h-auto object-cover object-top"
      src={img}
      alt={name}
    />
    <div className="p-6 flex flex-col justify-between">
      <blockquote className="mb-4">
        <p className="text-gray-700 text-base leading-relaxed">{quote}</p>
      </blockquote>
      <figcaption>
        <p className="text-indigo-600 font-semibold">{name}</p>
        <p className="text-sm text-gray-500">{title}</p>
      </figcaption>
    </div>
  </figure>
);

const DoubleTestimonialCards = () => (
  <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-lg font-semibold text-indigo-600 mb-6 border-l-4 border-indigo-600 pl-3">
        FEATURED SPEAKER
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        {testimonials.map((item, index) => (
          <TestimonialCard key={index} {...item} />
        ))}
      </div>
    </div>
  </section>
);

export default DoubleTestimonialCards;
