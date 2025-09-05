"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import BerinImage from '../images/Brine.jpeg'
import { HandThumbUpIcon, UserGroupIcon } from "@heroicons/react/24/outline"; // requires: npm install @heroicons/react

export default function WhyChoose() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-2xl shadow-xl p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900">Why Choose</h2>
          <h3 className="text-4xl font-extrabold text-brandBrown mb-6">
            PVM Agro
          </h3>

          <div className="space-y-6">
            {/* Item 1 */}
            <div className="flex items-start space-x-4">
              <HandThumbUpIcon className="w-10 h-10 text-green-600" />
              <div>
                <h4 className="text-lg font-semibold text-gray-800">Trusted Exporters</h4>
                <p className="text-gray-600">
                  We take immense pride in being recognized as trusted exporters of premium gherkins.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="flex items-start space-x-4">
              <UserGroupIcon className="w-10 h-10 text-green-600" />
              <div>
                <h4 className="text-lg font-semibold text-gray-800">Customer Satisfaction</h4>
                <p className="text-gray-600">
                  Ultimately, our success is measured by the satisfaction of our customers. 
                  We deliver a promise of quality.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Image
            src={BerinImage}
            alt="PVM Agro workers"
            width={600}
            height={100}
            className="rounded-2xl shadow-lg"
          />
        </motion.div>
      </div>
    </section>
  );
}
