import React from 'react';
import { useParams, Link } from 'react-router-dom';

const allPosts = [
  {
    id: 1,
    title: 'In usu laoreet repudiare legendos',
    date: 'January 21, 2021',
    image: 'blog_post2.jpg',
    content: 'Full blog content for post 1...',
  },
  // ...rest of the posts
];

const BlogPostDetail = () => {
  const { id } = useParams();
  const post = allPosts.find(p => p.id === parseInt(id));

  if (!post) {
    return <div className="text-center mt-10">Post not found.</div>;
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-10 bg-white rounded-lg shadow">
      <img src={post.image} alt={post.title} className="w-full h-72 object-cover rounded-md mb-6" />
      <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
      <p className="text-sm text-gray-500 mb-4">{post.date}</p>
      <div className="text-gray-800 space-y-4">
        <p>{post.content} (You can expand this to multiple paragraphs...)</p>
      </div>
      <Link to="/" className="inline-block mt-6 text-blue-600 hover:underline">← Back to Blog</Link>
    </div>
  );
};



export default BlogPostDetail;
