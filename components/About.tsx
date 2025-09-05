"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { AcademicCapIcon, ShieldCheckIcon, SparklesIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";

import Certificate from "../images/organic-badge-freeimg.png";
import Brine from "../images/Brine.jpeg";
import Brine2 from "../images/Brine2.jpeg";
import acid from "../images/acid.jpeg";
import acid2 from "../images/acid2.jpeg";

export default function About() {
  return (
    <section id="about" className="bg-white">
      {/* Hero Section */}
      <div
        className="relative h-[350px] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${acid2.src})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-white drop-shadow-lg relative z-10"
        >
          About PVM Agrotech & Our Journey
        </motion.h2>
      </div>

      {/* History Section */}
      <div className="bg-green-600 py-12">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-2 mb-4">
              <AcademicCapIcon className="w-8 h-8 text-white" />
              <h3 className="text-2xl font-bold text-white">History Of PVM Agrotech</h3>
            </div>
            <p className="text-white leading-relaxed">
              We started our journey in Jalihal, surrounded by farming communities. Our vision has been
              to lead as a global key player in the production, processing, and export of fresh produce.
              At PVM Agrotech, we take pride in delivering top-quality produce through a seamless
              process of production, processing, and export.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 gap-4">
              <Image src={Brine} alt="About Image 1" width={300} height={200} className="rounded-lg shadow-lg" />
              <Image src={Brine2} alt="About Image 2" width={300} height={200} className="rounded-lg shadow-lg" />
              <Image src={acid} alt="About Image 3" width={300} height={200} className="rounded-lg shadow-lg" />
              <Image src={acid2} alt="About Image 4" width={300} height={200} className="rounded-lg shadow-lg" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Certified Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Image src={Certificate} alt="Certified Exporters" width={400} height={300} className="rounded-lg shadow-md" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-2 mb-4">
            <ShieldCheckIcon className="w-8 h-8 text-green-600" />
            <h3 className="text-2xl font-bold text-brandBrown">Certified Manufacturers & Exporters</h3>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Our commitment to excellence is certified at every step. We operate 365 days a year, ensuring
            timely delivery and strong relationships with farmers. We focus on trust, quality, and global
            export standards.
          </p>
        </motion.div>
      </div>

      {/* USP Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 mb-6"
          >
            <SparklesIcon className="w-8 h-8 text-yellow-500" />
            <h3 className="text-3xl font-bold text-brandBrown">Our Unique Selling Point</h3>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-700 mb-8"
          >
            We specialize in the production, procurement, and export of fresh vegetables, with a keen focus
            on value addition. Partnering with innovative farmers, we ensure stringent international export standards.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            <Image src={Brine} alt="USP 1" width={250} height={180} className="rounded-lg shadow-md" />
            <Image src={Brine2} alt="USP 2" width={250} height={180} className="rounded-lg shadow-md" />
            <Image src={acid} alt="USP 3" width={250} height={180} className="rounded-lg shadow-md" />
            <Image src={acid2} alt="USP 4" width={250} height={180} className="rounded-lg shadow-md" />
          </motion.div>
        </div>
      </div>

      {/* Contact Section */}
      <div
        className="relative h-[250px] bg-cover bg-center flex items-center justify-center"
       style={{ backgroundImage: `url(${acid2.src})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center relative z-10 text-white"
        >
          <h3 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
            <PhoneIcon className="w-7 h-7" /> Connect With Us
          </h3>
          <p className="mb-6 flex items-center justify-center gap-2">
            <EnvelopeIcon className="w-5 h-5" />
            info@pvmagrotech.com
          </p>
          <button className="bg-green-500 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition">
            Let’s Talk Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
