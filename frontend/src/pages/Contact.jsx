import React from "react";
import {
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaWhatsapp,
  FaSolarPanel,
} from "react-icons/fa";

function Contact() {
  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-700 to-green-500 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">

          <span className="bg-white text-green-700 px-5 py-2 rounded-full font-semibold">
            Contact Chandrawati Infrastructure
          </span>

          <h1 className="text-5xl md:text-6xl font-bold mt-8">
            Let's Build A Greener Future Together
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-green-50">
            Contact our experts for solar installation, PM Surya Ghar
            subsidy assistance, rooftop solar consultation, and free site survey.
          </p>

        </div>
      </section>

      {/* Contact Cards */}
      <section className="max-w-7xl mx-auto py-20 px-4">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaPhoneAlt className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-3">Call Us</h3>
            <p>+91 9161620305</p>
            <p>+91 9569827587</p>
            <p>+91 9079921118</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaMapMarkerAlt className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-3">Office Address</h3>
            <p>
              A41/13 Sarvodaya Apartment
            </p>
            <p>
              Gomti Nagar Vistar
            </p>
            <p>
              Lucknow, Uttar Pradesh
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaClock className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-3">Working Hours</h3>
            <p>Monday - Saturday</p>
            <p>09:00 AM - 06:00 PM</p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-lg text-center">
            <FaWhatsapp className="text-green-600 text-4xl mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-3">WhatsApp</h3>

            <a
              href="https://wa.me/919161620305"
              target="_blank"
              rel="noreferrer"
              className="text-green-600 font-semibold"
            >
              Chat With Us
            </a>
          </div>

        </div>

      </section>

       {/* Service Areas */}
      <section className="bg-green-700 text-white py-20">

        <div className="max-w-6xl mx-auto text-center px-4">

          <h2 className="text-4xl font-bold mb-10">
            Our Service Areas
          </h2>

          <div className="flex flex-wrap justify-center gap-4">

            <span className="bg-white/20 px-6 py-3 rounded-full">
              Lucknow
            </span>

            <span className="bg-white/20 px-6 py-3 rounded-full">
              Ayodhya
            </span>

            <span className="bg-white/20 px-6 py-3 rounded-full">
              Faizabad
            </span>

            <span className="bg-white/20 px-6 py-3 rounded-full">
              Akbarpur
            </span>

          </div>

        </div>

      </section>

      {/* Hindi Section */}
      <section className="max-w-6xl mx-auto py-20 px-4 text-center">

        <h2 className="text-4xl font-bold text-green-700 mb-8">
          हमसे संपर्क करें
        </h2>

        <p className="text-lg text-gray-700 leading-9">
          चंद्रावती इंफ्रास्ट्रक्चर आपके घर, व्यवसाय और संस्थानों के लिए
          आधुनिक सोलर समाधान उपलब्ध कराता है। हमारी टीम आपको सरकारी
          सब्सिडी, सोलर इंस्टॉलेशन और तकनीकी सहायता प्रदान करने के लिए
          सदैव तत्पर है।
        </p>

      </section>

      {/* CTA */}
      <section className="bg-gray-900 text-white py-20">

        <div className="max-w-5xl mx-auto text-center px-4">

          <h2 className="text-5xl font-bold mb-6">
            Start Your Solar Journey Today
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            Get expert guidance and maximize your savings with solar energy.
          </p>

          <a
            href="tel:+919161620305"
            className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl inline-block font-semibold"
          >
            Call Now
          </a>

        </div>

      </section>

    </div>
  );
}

export default Contact;