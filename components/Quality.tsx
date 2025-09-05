"use client";

import { motion } from "framer-motion";
import {
  BeakerIcon,
  ScissorsIcon,
  Squares2X2Icon,
  SparklesIcon,
  ArchiveBoxIcon,
  ClipboardDocumentCheckIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import BgImage from "../images/gherkins.jpeg";
import Brine from "../images/Brine.jpeg";
import acid from "../images/acid.jpeg";
import acid2 from "../images/acid2.jpeg";

const steps = [
  {
    title: "Cultivation",
    desc: "Gherkins are cultivated in fields with proper soil conditions, optimal use of nutrients and proper care to ensure optimal growth ensuring responsible farming with our own in-house agri team and experts.",
    icon: SparklesIcon,
  },
  {
    title: "Harvesting",
    desc: "Gherkins are harvested when they are at their peak of freshness, usually before they become fully mature. This brings a crisp texture & ideal flavour.",
    icon: ScissorsIcon,
  },
  {
    title: "Sorting & Grading",
    desc: "Gherkins go through a sorting process through use of advanced grading machines and then sent for culling to eliminate defects. Only the highest quality cucumbers are selected.",
    icon: Squares2X2Icon,
  },
  {
    title: "Washing",
    desc: "The selected gherkins are thoroughly soaked in soaking tank and then washed in washing machine to remove dirt, debris and foreign materials. This step is crucial for maintaining cleanliness and hygiene.",
    icon: BeakerIcon,
  },
  {
    title: "Media Selection",
    desc: "Gherkins are preserved in media solution i.e. in vinegar, acetic acid or brine solution as per product specification given by our customers.",
    icon: ArchiveBoxIcon,
  },
  {
    title: "Packaging",
    desc: "We use food grade HDPE barrels for packing in two sizes 240 ltr or 260 ltr. Gross and net weight maintained as per specification. One container contains 80 barrels.",
    icon: ArchiveBoxIcon,
  },
  {
    title: "Quality Control",
    desc: "Quality control measures are implemented at every stage from cultivation to packing to ensure our products meet global food quality standards (FSSAI, FSSC 22000, KOSHER).",
    icon: ClipboardDocumentCheckIcon,
  },
];

export default function Quality() {
  return (
    <section id="quality" className="relative py-20">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src={acid2}
          alt="Gherkin process background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" /> {/* overlay */}
      </div>

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-extrabold text-white mb-4"
        >
          Gherkin Making Process
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-200 max-w-3xl mx-auto mb-12"
        >
          The process of producing pickled gherkins involves several steps to
          ensure quality and flavor. Here is the general overview of gherking
          processing.
        </motion.p>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="bg-white/90 backdrop-blur-lg rounded-xl shadow-lg p-6 text-left hover:shadow-xl transition"
            >
              <step.icon className="w-10 h-10 text-green-600 mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {step.title}
              </h3>
              <p className="text-gray-700 text-sm">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
