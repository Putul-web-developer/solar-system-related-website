import React from "react";
import { useNavigate } from "react-router-dom";

import {
  FaSolarPanel,
  FaBolt,
  FaHome,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

function Home() {
  const navigate = useNavigate();

  const scrollToSolutions = () => {
    document
      .getElementById("solar-solutions")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const solarSolutions = [
    {
      title: "On Grid Solar System",
      desc: "Connected directly with electricity grid. Reduce electricity bills and earn net metering benefits.",
      icon: <FaBolt />,
    },
    {
      title: "Off Grid Solar System",
      desc: "Complete energy independence with battery backup. Perfect for remote areas.",
      icon: <FaHome />,
    },
    {
      title: "Hybrid Solar System",
      desc: "Combines grid connectivity with battery storage for uninterrupted power supply.",
      icon: <FaSolarPanel />,
    },
  ];

  const benefits = [
    "Government Subsidy Support",
    "25+ Years System Life",
    "Expert Installation Team",
    "Net Metering Assistance",
    "Affordable Pricing",
    "Free Site Survey",
  ];

  return (
    <div className="bg-gray-50">

      {/* HERO SECTION */}
      <section
        className="relative min-h-screen bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80')",
        }}
      >
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 flex items-center justify-center min-h-screen px-4">
          <div className="text-center text-white max-w-5xl">

            <span className="bg-green-600 px-5 py-2 rounded-full font-semibold">
              PM Surya Ghar Muft Bijli Yojana
            </span>

            <h1 className="text-5xl md:text-7xl font-bold mt-8 leading-tight">
              Power Your Future
              <br />
              With Solar Energy
            </h1>

            <p className="text-xl md:text-2xl mt-8 text-gray-200">
              Chandrawati Infrastructure provides reliable solar solutions,
              government subsidy support, and professional installation services.
            </p>

            <div className="flex flex-wrap justify-center gap-5 mt-10">
              <button
                onClick={() => navigate("/contact")}
                className="bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl font-semibold"
              >
                Free Site Survey
              </button>

              <button
                onClick={scrollToSolutions}
                className="border border-white hover:bg-white hover:text-black px-8 py-4 rounded-xl font-semibold transition"
              >
                Explore Solutions
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* SOLAR SOLUTIONS */}
      <section
        id="solar-solutions"
        className="max-w-7xl mx-auto py-24 px-4"
      >
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-800">
            Solar Solutions
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {solarSolutions.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition"
            >
              <div className="text-5xl text-green-600 mb-6">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-600 leading-8">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-700 text-white py-24">
        <div className="max-w-5xl mx-auto text-center px-4">

          <h2 className="text-5xl font-bold mb-8">
            Start Saving With Solar Today
          </h2>

          <p className="text-xl mb-10">
            Book your free survey and discover how much you can save with
            PM Surya Ghar Muft Bijli Yojana.
          </p>

          <button
            onClick={() => navigate("/contact")}
            className="bg-white text-green-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100"
          >
            Contact Us
          </button>

        </div>
      </section>

    </div>
  );
}

export default Home;