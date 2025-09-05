"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

// heroicons
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
} from "@heroicons/react/24/outline";

// react-icons for social
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-12">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        {/* Logo + About */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Image
            src="/logo.jpg"
            alt="PVM Agro Tech Logo"
            width={120}
            height={120}
            className="mb-4"
          />
          <p className="text-gray-300 leading-relaxed">
            Dive into a world of deliciousness with PVM Agro Tech's finest
            gherkins. Our carefully cultivated pickles promise a crunchy burst
            of flavor in every bite.
          </p>
        </motion.div>

        {/* More Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-bold text-lg mb-4">More Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link
                href="/terms-and-conditions"
                className="hover:text-green-400"
              >
                › Terms & Conditions
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-green-400">
                › Privacy Policy
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="font-bold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link href="/" className="hover:text-green-400">
                › Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-green-400">
                › About Us
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-green-400">
                › Our Product
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-green-400">
                › Gallery
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-green-400">
                › Contact Us
              </Link>
            </li>
          </ul>
        </motion.div>

        {/* Contact Info + Social */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="font-bold text-lg mb-4">Contact Info</h3>
          <div className="flex items-start gap-3 text-gray-300">
            <MapPinIcon className="h-5 w-5 text-green-400 mt-1" />
            <p>
              M/S PVM Agro Tech Pvt Ltd 1st Main Road, Vidyanagar, Medehalli
              Road, Chitradurga, Karnataka – 577502
            </p>
          </div>
          <div className="flex items-center gap-3 mt-3 text-gray-300">
            <EnvelopeIcon className="h-5 w-5 text-green-400" />
            <a href="mailto:info@pvmagrotech.com" className="underline">
              info@pvmagrotech.com
            </a>
          </div>
          <div className="flex items-center gap-3 mt-3 text-gray-300">
            <PhoneIcon className="h-5 w-5 text-green-400" />
            <span>+91-9876543210</span>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-6 mt-5">
            <Link
              href="https://www.instagram.com/pvmagrotechpvtltd"
              target="_blank"
              className="hover:text-pink-500"
            >
              <FaInstagram className="h-7 w-7" />
            </Link>
            <Link
              href="https://wa.me/919686873426"
              target="_blank"
              className="hover:text-green-500"
            >
              <FaWhatsapp className="h-7 w-7" />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-700 mt-10 py-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} PVM Agro Tech Pvt Ltd. All Rights Reserved
        <br />
        Designed &amp; Developed By{" "}
        <span className="text-green-400">Nandish</span>
      </div>
    </footer>
  );
}
