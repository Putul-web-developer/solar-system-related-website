import React from "react";
import swaritimg from "../assets/swaritimg.jpeg";
import nikhilimg from "../assets/nikhilimg.jpeg";
import devimg from "../assets/devimg.jpeg";
import saloniimg from "../assets/saloniimg.jpeg";
const founders = [
{
name: "Mr. Swarit Singh",
role: "Founder",
image:
swaritimg,
description:
"Mr. Swarit Singh is the visionary Founder of Chandrawati Infrastructure. With a strong commitment to excellence, innovation, and sustainable development, he has played a key role in establishing the company as a trusted name in infrastructure and energy solutions. His leadership continues to drive the company's long-term growth and success.",
},
{
name: "Mr. Nikhil Kumar",
role: "Co-Founder",
image:
nikhilimg,
description:
"Mr. Nikhil Kumar serves as the Co-Founder of Chandrawati Infrastructure. He oversees business operations, project execution, and strategic planning. His dedication to quality service and customer satisfaction has contributed significantly to the company’s achievements.",
},
{
name: "Mr. Dev Vrat Pandey",
role: "Co-Founder",
image:
devimg,
description:
"Mr. Dev Vrat Pandey is the Co-Founder of Chandrawati Infrastructure. He brings expertise in technical planning, project management, and operational excellence. His innovative approach helps ensure the successful execution of infrastructure and solar energy projects.",
},
{
name: "Mrs. Saloni Jaiswal",
role: "Marketing Head",
image:
saloniimg,
description:
"Mrs. Saloni Jaiswal leads the marketing division of Chandrawati Infrastructure. She is responsible for brand development, customer engagement, and strategic marketing initiatives. Her efforts strengthen the company's presence and reputation in the market.",
},
];

function Founder() {
return ( <div className="bg-gray-50">

```
  {/* Hero Section */}
  <section className="relative h-[500px]">
    <img
      src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80"
      alt="Leadership"
      className="w-full h-full object-cover"
    />

    <div className="absolute inset-0 bg-black/70 flex items-center justify-center">
      <div className="text-center px-4">
        <h1 className="text-5xl md:text-7xl font-bold text-white">
          Our Founders & Leadership
        </h1>

        <p className="text-xl text-gray-200 mt-6 max-w-3xl mx-auto">
          Meet the visionary leaders behind Chandrawati Infrastructure,
          driving innovation, excellence, and sustainable development.
        </p>
      </div>
    </div>
  </section>

  {/* Introduction */}
  <section className="max-w-7xl mx-auto py-20 px-4">
    <div className="text-center">
      <h2 className="text-4xl font-bold text-green-700 mb-6">
        Leadership That Inspires Growth
      </h2>

      <p className="text-gray-600 text-lg leading-8 max-w-5xl mx-auto">
        Chandrawati Infrastructure is built on a foundation of trust,
        innovation, and commitment. Our leadership team brings years of
        expertise and a shared vision to deliver excellence across
        infrastructure, renewable energy, and development projects.
      </p>
    </div>
  </section>

  {/* Founder Cards */}
  <section className="max-w-7xl mx-auto pb-20 px-4">
    <div className="grid lg:grid-cols-2 gap-10">

      {founders.map((member, index) => (
        <div
          key={index}
          className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300"
        >
          <div className="md:flex">

            <div className="md:w-2/5">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover min-h-[350px]"
              />
            </div>

            <div className="md:w-3/5 p-8">
              <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
                {member.role}
              </span>

              <h3 className="text-3xl font-bold mt-4 text-gray-800">
                {member.name}
              </h3>

              <p className="text-gray-600 leading-7 mt-5">
                {member.description}
              </p>
            </div>

          </div>
        </div>
      ))}

    </div>
  </section>

  {/* Vision Section */}
  <section className="bg-green-700 text-white py-20">
    <div className="max-w-5xl mx-auto text-center px-4">

      <h2 className="text-4xl font-bold mb-8">
        Our Vision
      </h2>

      <p className="text-xl leading-9">
        To become a leading infrastructure and renewable energy company by
        delivering innovative, sustainable, and high-quality solutions that
        create lasting value for communities and future generations.
      </p>

    </div>
  </section>

  {/* Hindi Section */}
  <section className="max-w-6xl mx-auto py-20 px-4 text-center">

    <h2 className="text-4xl font-bold text-green-700 mb-6">
      हमारी नेतृत्व टीम
    </h2>

    <p className="text-lg text-gray-700 leading-9">
      चंद्रावती इंफ्रास्ट्रक्चर की सफलता के पीछे हमारी अनुभवी नेतृत्व
      टीम का महत्वपूर्ण योगदान है। हमारी टीम गुणवत्ता, नवाचार और
      ग्राहक संतुष्टि को सर्वोच्च प्राथमिकता देते हुए देश के विकास में
      अपना योगदान दे रही है।
    </p>

  </section>

</div>


);
}

export default Founder;
