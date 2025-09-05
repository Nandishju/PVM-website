"use client";
import { motion } from "framer-motion";

import Brine from "../images/Brine.jpeg";
import Brine2 from "../images/Brine2.jpeg";
import acid from "../images/acid.jpeg";
import acid2 from "../images/acid2.jpeg";

export default function Products() {
  const productList = [
    {
      id: 1,
      name: "Gherkins",
      description: "Made with farm-fresh mangoes and traditional spices.",
      image: Brine,
    },
    {
      id: 2,
      name: "Brine",
      description: "Pure, organic turmeric with vibrant color and rich aroma.",
      image: acid2
    },
    {
      id: 3,
      name: "Acid",
      description: "Sun-dried red chilies ground to perfection.",
      image: acid
    },
  ];

  return (
    <section id="products" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <motion.h2
          className="text-3xl font-semibold text-brandBrown mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Products
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-3">
          {productList.map((product, index) => (
            <motion.div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <img
                src={product.image.src}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-xl font-bold text-brandBrown">
                  {product.name}
                </h3>
                <p className="text-gray-600 mt-2">{product.description}</p>
                <motion.button
                  className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Learn More
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
