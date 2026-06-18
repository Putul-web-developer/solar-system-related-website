export default function About() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-medium">
             Chandrawati Infrastructure
          </span>

          <h1 className="text-5xl font-bold text-gray-800 mt-6">
            Powering Sustainable Tomorrow
          </h1>

          <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600">
            Chandrawati Infrastructure is a trusted solar energy company
            committed to providing reliable, affordable, and sustainable
            solar solutions for homes, businesses, industries, and institutions.
            Our mission is to help customers reduce electricity costs while
            contributing to a cleaner and greener future.
          </p>
        </div>

        {/* Company Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">

          <div>
            <img
              src="https://images.unsplash.com/photo-1509391366360-2e959784a276?q=80&w=1200"
              alt="Solar Installation"
              className="rounded-3xl shadow-lg"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6">
              Why Choose Chandrawati Infrastructure?
            </h2>

            <p className="text-gray-600 mb-4">
              We specialize in rooftop solar system installation,
              government subsidy assistance, net metering services,
              and complete solar project execution.
            </p>

            <p className="text-gray-600">
              From free site surveys to professional installation
              and long-term support, we provide end-to-end solar
              solutions designed to maximize savings and performance.
            </p>
          </div>

        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-600">
              Free Site Survey
            </h3>
            <p className="text-gray-600">
              Our experts analyze your property and recommend the
              most suitable solar solution at no cost.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-600">
              Expert Installation
            </h3>
            <p className="text-gray-600">
              Experienced professionals ensure safe, efficient,
              and high-quality solar installations.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md">
            <h3 className="text-xl font-bold mb-3 text-green-600">
              After Sales Support
            </h3>
            <p className="text-gray-600">
              Dedicated customer support and maintenance services
              to ensure long-term performance.
            </p>
          </div>

        </div>

        {/* Service Highlights */}
        <div className="bg-green-600 text-white rounded-3xl p-10 mb-20">

          <h2 className="text-3xl font-bold text-center mb-10">
            Our Commitment
          </h2>

          <div className="grid md:grid-cols-4 gap-8 text-center">

            <div>
              <h3 className="text-4xl font-bold">5 Years</h3>
              <p>Company Warranty</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">100%</h3>
              <p>Subsidy Assistance</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">25+</h3>
              <p>Years Panel Life</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold">24/7</h3>
              <p>Customer Support</p>
            </div>

          </div>

        </div>

        {/* Service Areas */}
        <div className="text-center">

          <h2 className="text-3xl font-bold mb-6">
            Areas We Serve
          </h2>

          <p className="text-lg text-gray-600 mb-8">
            We proudly provide solar solutions across Uttar Pradesh.
          </p>

          <div className="flex flex-wrap justify-center gap-4">

            <span className="bg-green-100 text-green-700 px-6 py-3 rounded-full">
              Lucknow
            </span>

            <span className="bg-green-100 text-green-700 px-6 py-3 rounded-full">
              Ayodhya
            </span>

            <span className="bg-green-100 text-green-700 px-6 py-3 rounded-full">
              Faizabad
            </span>

            <span className="bg-green-100 text-green-700 px-6 py-3 rounded-full">
              Akbarpur
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}