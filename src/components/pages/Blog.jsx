import  { useEffect } from "react";
import { Link } from "react-router-dom";
import BlogBanner from './blogBanner';

const blogPosts = [
  {
    id: 1,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 21, 2021',
    image: 'https://i.ibb.co/N68Hty06/kenny-eliason-3-GZNPBLIm-Wc-unsplash.jpg',
    content: 'Mei ex aliquid eleifend forensibus, quo ad dicta apeirian neglegentur...',
  },
  {
    id: 2,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 22, 2021',
    image: 'https://i.ibb.co/m5tzhq9L/susan-q-yin-2-JIvbo-GLeho-unsplash.jpg',
    content: 'Mei ex aliquid eleifend forensibus, quo ad dicta apeirian neglegentur...',
  },
  {
    id: 3,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 23, 2021',
    image: 'https://i.ibb.co/Q7050QYD/heather-ford-G4-LFhu-LXh-LE-unsplash.jpg',
    content: 'Mei ex aliquid eleifend forensibus, quo ad dicta apeirian neglegentur...',
  },
  {
    id: 4,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 24, 2021',
    image: 'https://i.ibb.co/846PF8Lp/daryadarya-livejournal-0-K5q-Ttts-HOo-unsplash.jpg',
    content: 'Mei ex aliquid eleifend forensibus, quo ad dicta apeirian neglegentur...',
  },
  {
    id: 5,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 25, 2021',
    image: 'https://i.ibb.co/tp6hQDSm/marvin-meyer-SYTO3xs06f-U-unsplash.jpg',
    content: 'Mei ex aliquid eleifend forensibus, quo ad dicta apeirian neglegentur...',
  },
  {
    id: 6,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 26, 2021',
    image: 'https://i.ibb.co/21dYkR68/headway-5-Qg-Iuu-Bx-Kw-M-unsplash.jpg',
    content: 'Mei ex aliquid eleifend forensibus, quo ad dicta apeirian neglegentur...',
  },
];

const Blog = () => {
  useEffect(() => {
    document.title = "Eventora | Blog";
    const favicon = document.getElementById("favicon");
    if (favicon) {
      favicon.href = "Eventora.png";
    }
  }, []);

  return (
    <div className="bg-gray-100 dark:bg-gray-100 dark:text-gray-800">
      {/* Blog Banner */}
      <div className="mb-6">
        <BlogBanner />
      </div>

      {/* Blog Section */}
      <section className="container max-w-6xl mx-auto px-4 py-6 space-y-10">
        {/* Featured Post */}
        <Link to="/post/0">
          <article className="grid gap-6 lg:grid-cols-12 mb-5 bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition">
            <img
              src="https://i.ibb.co/0yCnDKbR/daryadarya-livejournal-4-Hm-YTOb-Eh-TQ-unsplash.jpg"
              alt="Featured Post"
              className="w-full h-64 sm:h-96 lg:col-span-7 object-cover"
            />
            <div className="p-6 lg:col-span-5 flex flex-col justify-center space-y-3">
              <h2 className="text-2xl sm:text-4xl font-bold">
                Noster tincidunt reprimique ad pro
              </h2>
              <span className="text-xs text-gray-500">February 19, 2021</span>
              <p className="text-sm text-gray-700">
                Ei delenit sensibus liberavisse pri. Quod suscipit no nam. Est in graece fuisset,
                eos affert putent doctus id.
              </p>
            </div>
          </article>
        </Link>

        {/* Blog Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <Link to={`/post/${post.id}`} key={post.id}>
              <article
                className={`bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition ${
                  index >= 3 ? 'hidden sm:block' : ''
                }`}
              >
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-44 object-cover"
                />
                <div className="p-5 space-y-2">
                  <h3 className="text-lg font-semibold hover:underline">
                    {post.title}
                  </h3>
                  <span className="text-xs text-gray-500">{post.date}</span>
                  <p className="text-sm text-gray-700">{post.content}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center">
          <button className="px-6 py-3 text-sm font-medium rounded-md bg-white hover:bg-gray-200 transition">
            Load more posts...
          </button>
        </div>
      </section>
    </div>
  );
};

export default Blog;