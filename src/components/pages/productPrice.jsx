import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("hostelLiving.json")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  const handleBuyNow = (product) => {
  const existingProducts = JSON.parse(localStorage.getItem("selectedProducts")) || [];
  if (!existingProducts.some((p) => p.id === product.id)) {
    existingProducts.push(product);
    localStorage.setItem("selectedProducts", JSON.stringify(existingProducts));
  }
  navigate("/hotel-details");
};


  return (
    <div className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-screen-xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Hotel & Living Room Essentials
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              className="w-full bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  className="w-full h-64 object-cover"
                  src={product.image}
                  alt={product.title}
                />
                <div className="absolute top-0 right-0 bg-red-500 text-white px-2 py-1 m-2 rounded-md text-sm font-medium">
                  {product.tag}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg text-black font-semibold mb-2">
                  {product.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-lg text-gray-800">
                    {product.price}
                  </span>
                  <button
                    onClick={() => handleBuyNow(product)}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded mt-2 sm:mt-0"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductGrid;
