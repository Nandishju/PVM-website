"use client";
import { motion } from "framer-motion";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import {
  GlobeAltIcon,
  ClockIcon,
  CubeTransparentIcon,
  HandThumbUpIcon,
  ShieldCheckIcon,
  SparklesIcon
} from "@heroicons/react/24/outline";


import college from "../../images/1.png";
import img1 from "../../images/1.png";
import img2 from "../../images/2.JPG";
import img3 from "../../images/3.png";
import img4 from "../../images/4.JPG";
import img5 from "../../images/5.JPG";
import img6 from "../../images/6.JPG";
import img7 from "../../images/7.jpg";
import img8 from "../../images/8.jpg";
export default function ProductsPage() {

  

const images = [img1, img2, img3, img4, img5, img6, img7, img8];


  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero / Banner Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <motion.img
          src={college.src}
          alt="PVM Agro"
          className="w-full rounded-xl shadow-lg mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        />

        <motion.h1
          className="text-3xl md:text-4xl font-bold text-brandBrown mb-4"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          Discover a World Of Culinary Delight
        </motion.h1>

        <motion.p
          className="text-gray-700 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Welcome to PVM Agro, where we cultivate and deliver the finest gherkins, 
          setting the standard for quality and taste in the global market. With a commitment 
          to excellence, we take pride in our role as a leading producer and exporter of 
          premium gherkins...
        </motion.p>
      </section>

      {/* Product Info Cards */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-6">
          {/* Gherkin Variants */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-700 mb-4">
              Gherkins Variants
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>✔ Gherkins in Brine</li>
              <li>✔ Gherkins in Acetic Acid</li>
              <li>✔ Gherkins in Natural Vinegar</li>
            </ul>
            <p className="mt-4 text-sm text-gray-600">
              <strong>Appearance:</strong> Fresh, accurate and equally graded. <br />
              <strong>Texture:</strong> Firm, Crispy and Yummy. <br />
              <strong>Color:</strong> Olive Green to Yellow / Colorful brine.
            </p>
          </div>

          {/* Sizes */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-700 mb-4">We Do</h3>
            <ul className="text-gray-700">
              <li>Whole Gherkins with different sizes:</li>
            </ul>
            <table className="w-full mt-4 text-sm text-gray-700 border">
              <thead>
                <tr className="bg-gray-100">
                  <th className="p-2">Count/Kg</th>
                  <th className="p-2">Length (cms)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td className="p-2">5/15</td><td className="p-2">1–4</td></tr>
                <tr><td className="p-2">10/20</td><td className="p-2">3–6</td></tr>
                <tr><td className="p-2">20/30</td><td className="p-2">6–9</td></tr>
                <tr><td className="p-2">30/40</td><td className="p-2">9–12</td></tr>
              </tbody>
            </table>
          </div>

          {/* Packaging */}
          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-xl font-semibold text-green-700 mb-4">
              Our Packaging
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>✔ Drums of HDPE Food Grade – 240L/260L</li>
              <li>✔ Pails/Buckets 7.5L, 10L, 20L</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold text-brandBrown mb-6">
          Our Gherkin Journey
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <motion.img key={i} src={img.src} alt={`Gallery ${i + 1}`} />
          ))}
        </div>
      </section>

{/* Export Services */}
     <section className="bg-green-600 py-16 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Export Services</h2>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "Global reach",
                text: "PVM Agro takes pride in being a global player in the gherkin market. We ensure that our premium gherkins reach customers around the world.",
                icon: GlobeAltIcon,
              },
              {
                number: "02",
                title: "Timely delivery",
                text: "With an efficient supply chain & logistics network, we guarantee prompt & reliable deliveries, maintaining the freshness & quality of product.",
                icon: ClockIcon,
              },
              {
                number: "03",
                title: "Eco-friendly packaging",
                text: "Our commitment to the environment extends to our packaging; we chose eco-friendly packaging solutions to reduce burden on mother earth.",
                icon: CubeTransparentIcon,
              },
            ].map((service, i) => (
              <motion.div
                key={i}
                className="bg-white text-black p-6 rounded-xl shadow hover:shadow-lg"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <service.icon className="w-10 h-10 text-green-600 mb-4 mx-auto" />
                <p className="text-gray-500 font-bold mb-2">— {service.number}</p>
                <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-700 mb-4">{service.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Gherkins Section */}
     <section
        className="relative py-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/gherkin-bg.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center text-white">
          {/* Left Content */}
          <div>
            <p className="text-sm uppercase tracking-wide mb-2">
              What special about our gherkins
            </p>
            <h2 className="text-3xl font-bold mb-6">
              Fresh, Quality Gherkins, Grown Organically
            </h2>
            <p className="text-gray-200 leading-relaxed">
              We prioritize quality at every step, ensuring our gherkins meet
              international standards. Grown organically, handpicked at the peak
              of ripeness, our gherkins promise an unparalleled fusion of flavour
              and texture.
            </p>
            <p className="mt-4 text-gray-200 leading-relaxed">
              Our commitment extends to a healthy and eco-friendly choice for
              your table. Enjoy simple, natural goodness with PVM Agro’s
              gherkins.
            </p>
          </div>

          {/* Right Feature Cards */}
          <div className="space-y-6">
            {[
              {
                title: "Handpicked Freshness",
                text: "Our gherkins are handpicked at the peak of ripeness to ensure optimal flavor and texture. We believe in delivering nothing but the best.",
                icon: HandThumbUpIcon,
              },
              {
                title: "Strict Quality Control",
                text: "Every gherkin undergoes rigorous quality checks to meet international standards. From farm to table, we maintain strict assurance.",
                icon: ShieldCheckIcon,
              },
              {
                title: "Organic Cultivation",
                text: "Our gherkins are grown using sustainable practices, free from harmful chemicals, making them healthier for you and the planet.",
                icon: SparklesIcon,
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                className="bg-white/90 backdrop-blur p-5 rounded-xl shadow text-black flex items-start space-x-4"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                <feature.icon className="w-8 h-8 text-green-600 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-green-700">
                    {feature.title}
                  </h3>
                  <p className="text-gray-700 text-sm">{feature.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
