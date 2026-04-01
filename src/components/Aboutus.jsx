function Aboutus() {
  return (
    <section className="w-full bg-white py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE */}
        <div>
          <p className="text-blue-800 italic mb-4">About Us</p>
          <h2 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            BRIGHT STAR DENTAL CLINIC
          </h2>
        </div>

        {/* RIGHT SIDE */}
        <div className="text-gray-700 mt-16 text-lg leading-relaxed">
          <p className="mb-4">
            At Bright Star Dental Clinic, we are dedicated to providing
            high-quality, patient-centered dental care in a comfortable and
            friendly environment. Our team of experienced professionals is
            committed to helping you achieve and maintain a healthy, confident
            smile.
          </p>

          <p className="mb-4">
            We offer a wide range of dental services including routine
            check-ups, teeth cleaning, cosmetic dentistry, and advanced
            treatments tailored to meet your individual needs. Using modern
            technology and gentle techniques, we ensure every visit is safe and
            stress-free.
          </p>

          <p className="mb-10">
            Our mission is to improve oral health and enhance smiles by
            providing affordable, reliable, and compassionate dental care to our
            community.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Aboutus;
