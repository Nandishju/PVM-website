"use client";
import { motion } from "framer-motion";
import GerkinsImage from "../images/gherkins.jpeg";

export default function TermsAndConditions() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div
        className="relative bg-cover bg-center h-72 flex items-center justify-center"
        style={{
          backgroundImage: `url(${GerkinsImage.src})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-5xl font-bold text-white z-10 drop-shadow-lg"
        >
          Terms & Conditions
        </motion.h1>
      </div>

      {/* Main Content */}
      <section className="flex-1 bg-gradient-to-b from-white to-green-50 py-16 px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto bg-white shadow-2xl rounded-2xl p-10 border border-green-100"
        >
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 italic mb-10 text-center text-lg"
          >
            Welcome to <span className="font-semibold text-green-800">varshapicklz.com</span>!  
            By using our website, you agree to the following terms and conditions.
          </motion.p>

          <div className="space-y-8 text-gray-700 leading-relaxed">
            {[
              {
                title: "1. Acceptance",
                content:
                  "By accessing this website, we assume you accept these terms and conditions. Do not continue to use varshapicklz.com if you do not agree.",
              },
              {
                title: "2. Cookies",
                content:
                  "We employ the use of cookies. By accessing varshapicklz.com, you agree to the use of cookies in accordance with our Privacy Policy.",
              },
              {
                title: "3. License",
                content:
                  "Unless otherwise stated, PVM Agro and/or its licensors own the intellectual property rights for all material on varshapicklz.com. All rights reserved.",
                list: [
                  "Republishing material is prohibited",
                  "Selling or renting content is prohibited",
                  "Reproduction without permission is prohibited",
                ],
              },
              {
                title: "4. User Comments",
                content:
                  "Users may post comments, but PVM Agro does not filter or review them beforehand. Comments reflect the views of the individual and not the company.",
              },
              {
                title: "5. Hyperlinking",
                content:
                  "Certain organizations such as government agencies, search engines, and news organizations may link to our website without prior approval.",
              },
              {
                title: "6. iFrames",
                content:
                  "Without prior approval, you may not create frames that alter the appearance of our website.",
              },
              {
                title: "7. Content Liability",
                content:
                  "We are not responsible for content that appears on your website if you link to us. You agree to defend us against claims arising from your site.",
              },
              {
                title: "8. Disclaimer",
                content:
                  "To the fullest extent permitted by law, we exclude all warranties and liability relating to this website. We are not responsible for any loss or damage caused by using our site.",
              },
            ].map((section, idx) => (
              <motion.section
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <h2 className="text-2xl font-semibold text-green-800 mb-3">
                  {section.title}
                </h2>
                <p>{section.content}</p>
                {section.list && (
                  <ul className="list-disc ml-6 mt-2 text-gray-600">
                    {section.list.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )}
              </motion.section>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-center mt-10 text-sm text-gray-500"
          >
            © {new Date().getFullYear()} PVM Agro. All Rights Reserved.
          </motion.p>
        </motion.div>
      </section>

    </div>
  );
}
