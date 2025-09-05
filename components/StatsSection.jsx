"use client";

import { motion, useAnimation } from "framer-motion";
import { HandThumbUpIcon, BuildingOffice2Icon, UserIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";

export default function StatsSection() {
  const stats = [
    {
      id: 1,
      icon: <HandThumbUpIcon className="w-12 h-12" />,
      value: 4.5,
      label: "RATINGS",
    },
    {
      id: 2,
      icon: <BuildingOffice2Icon className="w-12 h-12" />,
      value: 1,
      label: "FSSAI CERTIFIED FOOD PRODUCTION UNIT",
    },
    {
      id: 3,
      icon: <UserIcon className="w-12 h-12" />,
      value: 20,
      suffix: "+",
      label: "HAPPY CUSTOMERS",
    },
  ];

  return (
    <section
      className="relative py-20 bg-cover bg-center text-white"
      style={{
        backgroundImage: "url('/images/factory-bg.jpg')", // place image in /public/images/
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.id}
            className="flex flex-col items-center justify-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            {/* Icon */}
            <motion.div
              whileHover={{ scale: 1.2, rotate: 5 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="mb-4 text-green-400"
            >
              {stat.icon}
            </motion.div>

            {/* Animated Number */}
            <motion.h3
              className="text-4xl font-bold"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
            >
              {stat.value}
              {stat.suffix ?? ""}
            </motion.h3>

            {/* Label */}
            <p className="mt-2 text-sm md:text-base">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
