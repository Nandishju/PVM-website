import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import Link from "next/link";
import {
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="text-3xl font-semibold text-brandBrown">Contact Us</h2>
          <p className="mt-4 text-gray-700">
            M/S PVM Agro Tech Pvt Ltd
            <br />
            1st Main Road, Vidyanagar,
            <br />
            Medehalli Road, Chitradurga,
            <br />
            Karnataka – 577502
          </p>

          <div className="flex items-center gap-3 mt-3 text-gray-300">
            <EnvelopeIcon className="h-5 w-5 text-green-400" />
            <a href="mailto:info@pvmagrotech.com" className="underline">
              <strong>info@pvmagrotech.com</strong>
            </a>
          </div>
          <div className="flex items-center gap-3 mt-3 text-gray-300">
            <PhoneIcon className="h-5 w-5 text-green-400" />
            <span>
              <strong>+91-9876543210</strong>
            </span>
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
        </div>
        <div className="h-64 border rounded overflow-hidden">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=1st+Main+Road,+Vidyanagar,+Medehalli+Road,+Chitradurga,+Karnataka+577502&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
}