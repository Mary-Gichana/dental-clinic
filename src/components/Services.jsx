import React from "react";

const services = [
  {
    title: "Teeth Cleaning",
    description:
      "Professional dental cleaning to remove plaque, tartar, and stains, keeping your teeth healthy and bright.",
    image: "/Images/dental1.jpg",
  },
  {
    title: "Dental Check-Ups",
    description:
      "Regular examinations to detect and prevent oral health issues early, ensuring long-term dental wellness.",
    image: "/Images/dental4.jpg",
  },
  {
    title: "Teeth Whitening",
    description:
      "Enhance your smile with safe and effective whitening treatments for a brighter, more confident look.",
    image: "/Images/dental6.jpg",
  },
  {
    title: "Tooth Extraction",
    description:
      "Safe and painless removal of damaged or problematic teeth using modern dental techniques.",
    image: "/Images/dental7.jpg",
  },
  {
    title: "Braces & Alignment",
    description:
      "Orthodontic solutions to straighten teeth, correct bite issues, and improve overall dental appearance.",
    image: "/Images/dental10.jpg",
  },
  {
    title: "Dental Fillings",
    description:
      "Restore damaged teeth with durable fillings that protect and maintain your natural smile.",
    image: "/Images/dentall11.jpg",
  },
];

function Services() {
  return (
    <section className="bg-blue-50 py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto mt-9">
        {/* HEADER */}
        <div className="mb-14 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-blue-800 mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
            At Bright Star Dental Clinic, we provide a full range of dental
            services designed to keep your smile healthy, beautiful, and
            confident.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 group"
            >
              {/* IMAGE */}
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-44 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* CONTENT */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-700 transition">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
