import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import HotelBanner from './hotelBooksBanner';
const HotelsBooks = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.title = "Eventora | Hotel Details";
    const favicon = document.getElementById("favicon");
    if (favicon) favicon.href = "Eventora.png";
  }, []);

  useEffect(() => {
    const storedProducts = JSON.parse(localStorage.getItem("selectedProducts"));
    if (storedProducts && storedProducts.length > 0) {
      setProducts(storedProducts);
    } else {
      setError("No products found.");
    }
    setLoading(false);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const filteredProducts = products.filter((product) => product.id !== id);
      localStorage.setItem("selectedProducts", JSON.stringify(filteredProducts));
      setProducts(filteredProducts);

      if (filteredProducts.length === 0) {
        navigate("/");
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-20">
        <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <p className="text-center mt-10 text-red-500">
        {error}
      </p>
    );
  }

  return (
    <>
    <HotelBanner />
    <div className="max-w-screen-lg mx-auto p-6 bg-white shadow-md mt-8 rounded-2xl">
      <h2 className="text-3xl text-black font-bold mb-4">Your Selected Products</h2>
      {products.map((product) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6 p-4 bg-gray-100 rounded-lg shadow-sm"
        >
          <h3 className="text-2xl font-bold mb-2">{product.title}</h3>
          <motion.img
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-cover rounded-lg mb-4 cursor-pointer"
          />
          <div className="space-y-2 text-gray-700">
            <p><strong>Category:</strong> {product.tag || "N/A"}</p>
            <p><strong>Price:</strong> {product.price || "N/A"}</p>
            <p><strong>Description:</strong> {product.description || "No description provided."}</p>
            <button
              onClick={() => handleDelete(product.id)}
              className="mt-4 w-full py-2 bg-red-500 text-white rounded hover:bg-red-600 transition duration-200"
            >
              Delete Product
            </button>
          </div>
        </motion.div>
      ))}
    </div>
    </>
  );
};

export default HotelsBooks;
