import React from "react";
import { useNavigate } from "react-router-dom";

const solarSystems = [
{
title: "ON-GRID SOLAR SYSTEM",
image:
"https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1200&q=80",
desc: "Grid connected solar system that helps reduce electricity bills and provides net-metering benefits.",
features: [
"Net Metering Available",
"Lower Installation Cost",
"Best for Urban Homes",
"Low Maintenance",
],
},
{
title: "OFF-GRID SOLAR SYSTEM",
image:
"https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?auto=format&fit=crop&w=1200&q=80",
desc: "Battery based solar solution suitable for villages and areas with unreliable electricity.",
features: [
"Battery Backup",
"No Grid Required",
"24x7 Power Supply",
"Energy Independence",
],
},
{
title: "HYBRID SOLAR SYSTEM",
image:
"https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80",
desc: "Combination of on-grid and battery backup system for uninterrupted power.",
features: [
"Grid + Battery",
"Maximum Savings",
"Smart Energy Usage",
"Reliable Backup",
],
},
];

const highlights = [
"₹78,000 तक की सब्सिडी",
"25+ वर्षों तक स्वच्छ ऊर्जा",
"बिजली बिल में 90% तक बचत",
"नेट मीटरिंग सुविधा",
"पर्यावरण संरक्षण",
"ऊर्जा आत्मनिर्भरता",
];

function Solar() {
  const navigate = useNavigate();

  return ( <div className="bg-gray-50">


  {/* HERO SECTION */}
  <section
    className="relative h-[650px] bg-cover bg-center"
    style={{
      backgroundImage:
        "url('https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1600&q=80')",
    }}
  >
    <div className="absolute inset-0 bg-black/70"></div>

    <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-center items-center text-center px-4">

      <span className="bg-yellow-500 text-black px-5 py-2 rounded-full font-bold mb-5">
        प्रधानमंत्री सूर्य घर योजना
      </span>

      <h1 className="text-4xl md:text-7xl font-bold text-white">
        PM SURYA GHAR
      </h1>

      <h2 className="text-3xl md:text-6xl font-bold text-green-400 mt-3">
        MUFT BIJLI YOJANA
      </h2>

      <p className="text-2xl md:text-3xl text-yellow-300 mt-6 font-semibold">
        अपना घर, अपनी बिजली, अपना स्वाभिमान
      </p>

      <p className="text-white text-lg md:text-xl mt-4 max-w-4xl">
        अब हर घर बनेगा ऊर्जा आत्मनिर्भर। सौर ऊर्जा अपनाएं,
        बिजली बिल घटाएं और पर्यावरण संरक्षण में अपना योगदान दें।
      </p>

      <button
        onClick={() => navigate("/contact")}
        className="mt-8 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg text-white font-bold text-lg"
      >
        Apply For Solar Subsidy
      </button>
    </div>
  </section>

  {/* ABOUT */}
  <section className="max-w-7xl mx-auto py-20 px-4">
    <h2 className="text-4xl font-bold text-center text-green-700 mb-8">
      प्रधानमंत्री सूर्य घर मुफ्त बिजली योजना
    </h2>

    <div className="bg-white rounded-2xl shadow-lg p-8">
      <p className="text-lg text-gray-700 leading-8">
        प्रधानमंत्री सूर्य घर मुफ्त बिजली योजना भारत सरकार की एक
        महत्वाकांक्षी पहल है जिसका उद्देश्य देश के करोड़ों परिवारों
        को सौर ऊर्जा से जोड़ना है।
      </p>

      <p className="text-lg text-gray-700 leading-8 mt-4">
        इस योजना के तहत नागरिक अपनी छत पर सोलर पैनल स्थापित कर
        बिजली बिल में भारी बचत कर सकते हैं तथा सरकार द्वारा दी जाने
        वाली सब्सिडी का लाभ प्राप्त कर सकते हैं।
      </p>

      <p className="text-lg text-gray-700 leading-8 mt-4">
        यह योजना स्वच्छ ऊर्जा को बढ़ावा देने, कार्बन उत्सर्जन कम
        करने और देश को ऊर्जा के क्षेत्र में आत्मनिर्भर बनाने की दिशा
        में एक महत्वपूर्ण कदम है।
      </p>
    </div>
  </section>

  {/* HIGHLIGHTS */}
  <section className="max-w-7xl mx-auto px-4 pb-20">
    <h2 className="text-3xl font-bold text-center mb-10">
      योजना की मुख्य विशेषताएं
    </h2>

    <div className="grid md:grid-cols-3 gap-6">
      {highlights.map((item, index) => (
        <div
          key={index}
          className="bg-green-50 border-l-4 border-green-600 p-6 rounded-xl shadow"
        >
          <h3 className="font-semibold text-lg">{item}</h3>
        </div>
      ))}
    </div>
  </section>

  {/* SOLAR SYSTEMS */}
  <section className="bg-white py-20">
    <div className="max-w-7xl mx-auto px-4">

      <h2 className="text-4xl font-bold text-center mb-12">
        Solar System Types
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {solarSystems.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition"
          >
            <img
              src={item.image}
              alt={item.title}
              className="h-60 w-full object-cover"
            />

            <div className="p-6">
              <h3 className="font-bold text-xl text-green-700 mb-3">
                {item.title}
              </h3>

              <p className="text-gray-600 mb-4">
                {item.desc}
              </p>

              <ul className="space-y-2">
                {item.features.map((feature, i) => (
                  <li key={i}>
                    ✅ {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

    </div>
  </section>

  {/* SUBSIDY */}
  <section className="bg-green-700 text-white py-20">
    <div className="max-w-7xl mx-auto px-4">

      <h2 className="text-4xl font-bold text-center mb-12">
        Subsidy Benefits
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-white text-black rounded-xl p-8 text-center">
          <h3 className="text-3xl font-bold">1 kW</h3>
          <p className="mt-3 text-xl">₹30,000 Subsidy</p>
        </div>

        <div className="bg-white text-black rounded-xl p-8 text-center">
          <h3 className="text-3xl font-bold">2 kW</h3>
          <p className="mt-3 text-xl">₹60,000 Subsidy</p>
        </div>

        <div className="bg-white text-black rounded-xl p-8 text-center">
          <h3 className="text-3xl font-bold">3 kW+</h3>
          <p className="mt-3 text-xl">Up To ₹78,000</p>
        </div>
      </div>

    </div>
  </section>

  {/* TABLE */}
  <section className="max-w-5xl mx-auto py-20 px-4">
    <h2 className="text-3xl font-bold text-center mb-8">
      आपके घर के लिए कौन सा सिस्टम सही है?
    </h2>

    <div className="overflow-x-auto">
      <table className="w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-green-700 text-white">
          <tr>
            <th className="p-4">मासिक बिजली बिल</th>
            <th className="p-4">अनुशंसित सिस्टम</th>
          </tr>
        </thead>

        <tbody>
          <tr className="border-b">
            <td className="p-4">₹1000 - ₹2000</td>
            <td className="p-4">1 kW</td>
          </tr>

          <tr className="border-b">
            <td className="p-4">₹2000 - ₹4000</td>
            <td className="p-4">2 kW</td>
          </tr>

          <tr className="border-b">
            <td className="p-4">₹4000 - ₹7000</td>
            <td className="p-4">3 kW</td>
          </tr>

          <tr>
            <td className="p-4">₹7000+</td>
            <td className="p-4">5 kW+</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>

  {/* CTA */}
  <section className="bg-gradient-to-r from-green-700 to-green-500 text-white py-20">
    <div className="max-w-5xl mx-auto text-center px-4">

      <h2 className="text-4xl font-bold mb-5">
        आज ही सोलर लगवाएं और बिजली बिल से छुटकारा पाएं
      </h2>

      <p className="text-xl mb-8">
        प्रधानमंत्री सूर्य घर मुफ्त बिजली योजना के तहत
        सब्सिडी का लाभ प्राप्त करें।
      </p>

      <button className="bg-white text-green-700 px-8 py-4 rounded-lg font-bold text-lg">
        Apply Now
      </button>

    </div>
  </section>

</div>

);
}

export default Solar;
