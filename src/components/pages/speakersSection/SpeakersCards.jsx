import  { useEffect, useState } from "react";

const cards = [
  {
    img: "https://i.ibb.co/dJxrFgp5/brayan-granados-mw-WIzc-Yj-Hj0-unsplash.jpg",
    tag: "Speakers",
    title: "Snttvit",
    description:
      "Mauris et lorem at elit tristique dignissim et ullamcorper elit. In sed feugiat mi. Etiam ut lacinia dui.",
  },
  {
    img: "https://i.ibb.co/tMN34hC5/pedram-sedghi-l-LQ21l-V8g-Ik-unsplash.jpg",
    tag: "Leaders",
    title: "Gulnar Mardanova",
    description:
      "Curabitur vel sapien id neque laoreet tincidunt. Vivamus a lorem a ligula blandit tincidunt a nec leo.",
  },
  {
    img: "https://i.ibb.co/HfQPMbR3/sergey-mikheev-n5-PAZ-APFj-A-unsplash.jpg",
    tag: "RJ",
    title: "Lynn Nova",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
];

const Card = ({ img, tag, title, description }) => (
  <div className="bg-white border border-gray-200 rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300 group flex flex-col">
    <div className="overflow-hidden">
      <img
        src={img}
        alt={title}
        className="w-full h-64 object-cover object-top  transform group-hover:scale-105 transition duration-300"
      />
    </div>
    <div className="p-5 flex flex-col flex-grow">
      <span className="text-sm uppercase tracking-wide text-indigo-600 font-semibold mb-1">{tag}</span>
      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  </div>
);


const LoadingCard = () => (
  <div className="bg-white border border-gray-200 rounded-2xl shadow-md p-4 animate-pulse flex flex-col">
    <div className="bg-gray-200 h-60 rounded w-full mb-4"></div>
    <div className="space-y-3">
      <div className="h-4 bg-gray-300 rounded w-1/3"></div>
      <div className="h-5 bg-gray-300 rounded w-2/3"></div>
      <div className="h-3 bg-gray-200 rounded w-full"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6"></div>
    </div>
  </div>
);

const AnimatedCardGrid = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-indigo-600 text-lg font-semibold mb-4 border-l-4 border-indigo-600 pl-3">
          OUR SPEAKER
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array(3).fill(0).map((_, index) => <LoadingCard key={index} />)
            : cards.map((card, index) => <Card key={index} {...card} />)}
        </div>
      </div>
    </section>
  );
};

export default AnimatedCardGrid;
