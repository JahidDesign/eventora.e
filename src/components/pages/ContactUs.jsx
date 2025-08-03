import { useEffect } from "react";
import { motion } from "framer-motion";
import ContacBanner from './contactBanner';
import Features from './FeaturesContact';

const ContactUs = () => {
  useEffect(() => {
    document.title = "Contact | My Site";
    const favicon = document.getElementById("favicon");
    if (favicon) favicon.href = "Eventora.png";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <ContacBanner />
      <Features />

      <motion.section
        className="py-12 px-4 md:px-8 lg:px-16 xl:px-24 bg-gray-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <motion.h2
          className="text-lg font-semibold text-indigo-600 mb-6 border-l-4 border-indigo-600 pl-2"
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          OUR CONTACT
        </motion.h2>

        {/* Google Map */}
        <motion.div
          className="rounded-xl overflow-hidden shadow-md mb-12"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158858.5851960224!2d-0.2664050245106056!3d51.52852620113951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2sbd!4v1746693337672!5m2!1sen!2sbd"
            className="w-full h-72 md:h-96 border-0"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-white rounded-xl shadow-xl p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          {/* Contact Form */}
          <form className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-lg border text-black border-gray-300 px-4 py-3 shadow-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
              required
            />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full rounded-lg border text-black border-gray-300 px-4 py-3 shadow-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
              required
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full rounded-lg border text-black border-gray-300 px-4 py-3 shadow-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
              required
            ></textarea>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 text-sky-600 border-gray-300 focus:ring-sky-500"
              />
              <label className="text-sm text-gray-600">Send me a copy of this message</label>
            </div>

            <button
              type="submit"
              className="w-full bg-sky-600 text-black py-3 rounded-lg font-semibold hover:bg-sky-700 transition"
            >
              Send Message
            </button>
          </form>

          {/* Contact Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ContactItem
              icon="phone"
              title="Technical Support"
              lines={["eventora.uk@gmail.com", "028 6781 0489"]}
            />
            <ContactItem
              icon="home"
              title="Address"
              lines={["38 South Bridge", "Edinburgh, United Kingdom"]}
            />
            <ContactItem
              icon="building"
              title="Land Line"
              lines={["028 6781 0489"]}
            />
            <ContactItem
              icon="mobile"
              title="Mobile"
              lines={["+447415103842"]}
            />
          </div>
        </motion.div>
      </motion.section>
    </motion.div>
  );
};

const ContactItem = ({ icon, title, lines }) => {
  const iconMap = {
    phone: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M3 5h2l3.6 7.59-1.35 2.44..." />
      </svg>
    ),
    home: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M4 12l1.41-1.41L12 3l..." />
      </svg>
    ),
    building: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M3 21h18M9 3v18m6-18v18" />
      </svg>
    ),
    mobile: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path d="M7 4h10v16H7z" />
      </svg>
    ),
  };

  return (
    <motion.div
      className="flex gap-4 items-start"
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="bg-sky-100 text-sky-600 p-3 rounded-full">
        {iconMap[icon]}
      </div>
      <div>
        <p className="font-bold text-gray-800 mb-1">{title}</p>
        {lines.map((line, i) => (
          <p key={i} className="text-sm text-gray-600">{line}</p>
        ))}
      </div>
    </motion.div>
  );
};

export default ContactUs;
