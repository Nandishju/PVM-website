"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Nitesh from '../images/Nitesh-Kumar.jpg';
import Arjun from '../images/Arjun-Sharma.jpg';
import Sidharth from '../images/Sidharth-Gupta.jpg';

const testimonials = [
  {
    name: "Nitesh Kumar",
    role: "Buyer",
    text: "We have been purchasing gherkins from PVM Agro for years & their superior quality have been key factors in satisfying our international customers.",
    image: Nitesh,
    rating: 5,
  },
  {
    name: "Arjun Sharma",
    role: "Partner",
    text: "Our collaboration with PVM Agro has been a strategic move for our business. I’m proud to be associated with a supplier like PVM Agro.",
    image: Arjun,
    rating: 5,
  },
  {
    name: "Sidharth Gupta",
    role: "Client",
    text: "Our long standing partnership with PVM Agro has been incredibly rewarding. The freshness & superior quality of their gherkins is amazing.",
    image: Sidharth,
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 bg-green-500">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-white mb-2"
        >
          What our customers are saying
        </motion.h2>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-20 h-1 bg-white mx-auto mb-12 rounded"
        />

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-xl transition"
            >
              <Image
                src={t.image}
                alt={t.name}
                width={80}
                height={80}
                className="rounded-full mb-4"
              />
              <p className="text-gray-700 text-sm mb-4">{t.text}</p>
              <h3 className="font-semibold text-lg text-gray-900">{t.name}</h3>
              <p className="text-gray-500 text-xs mb-2">{t.role}</p>
              <div className="flex justify-center">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
