import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import pvmBanner from "../../images/pvm-banner.jpeg";
import {
  PhoneIcon,
  MapPinIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div
        className="h-72 flex items-center justify-center bg-cover bg-center relative"
        style={{ backgroundImage: `url(${pvmBanner.src})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <h1 className="relative text-4xl md:text-5xl font-extrabold text-white drop-shadow-xl">
          Contact Us
        </h1>
      </div>

      {/* Contact Section */}
      <section className="py-20 text-center px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
          Have any Questions?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We’d love to hear from you. Get in touch with us through phone, email,
          or by visiting our office. Our team is always ready to assist you.
        </p>

        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Phone */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform">
            <PhoneIcon className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="font-bold text-xl mb-2">Call Us</h3>
            <p className="text-lg">+91-9844877338</p>
          </div>

          {/* Address */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform">
            <MapPinIcon className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="font-bold text-xl mb-2">Visit Us</h3>
            <p className="text-lg leading-relaxed">
              M/S PVM Agro Tech Pvt Ltd
              <br />
              1st Main Road, Vidyanagar,
              <br />
              Medehalli Road, Chitradurga,
              <br />
              Karnataka – 577502
            </p>
          </div>

          {/* Email */}
          <div className="bg-gradient-to-r from-green-600 to-green-500 text-white p-8 rounded-2xl shadow-lg hover:scale-105 transition-transform">
            <EnvelopeIcon className="w-12 h-12 mb-4 mx-auto" />
            <h3 className="font-bold text-xl mb-2">Email Us</h3>
            <p className="text-lg">sales@pvmagrotech.com</p>
          </div>
        </div>
      </section>

      {/* Google Map */}
      <section className="relative w-full h-[450px] mb-12 px-4">
        <div className="rounded-2xl overflow-hidden shadow-lg max-w-6xl mx-auto h-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3890.033949397415!2d77.76097957479572!3d12.835322487474223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae5a4b25a1f3a9%3A0xf918ef6f7ce24983!2sKolar%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1692456123456!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </section>

      <Footer />
    </div>
  );
}
