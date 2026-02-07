"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F7FF] overflow-x-hidden">

      {/* HERO */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between 
        px-4 sm:px-6 md:px-10 
        py-16 sm:py-20 md:py-24 
        max-w-7xl mx-auto gap-12">

        {/* LEFT */}
        <div className="max-w-xl text-center md:text-left space-y-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl 
            font-bold leading-tight text-[#0D1B3E]">
            Deliver Certificates with Confidence
          </h1>

          <p className="text-base sm:text-lg text-[#4A5568] leading-relaxed">
            Generate, manage, and deliver professional certificates instantly.
            Perfect for academies, institutes, companies, and creators.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
            <button className="w-full sm:w-auto px-8 py-3 rounded-full 
              bg-[#4C6FFF] text-white font-semibold 
              hover:bg-[#3A59DB] transition">
              Get Started
            </button>

            <button className="w-full sm:w-auto px-8 py-3 rounded-full 
              border border-[#A259FF] text-[#A259FF] font-semibold 
              hover:bg-[#F1E8FF] transition">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="w-full max-w-sm sm:max-w-md md:max-w-lg">
          <Image
            src="/certificate-illustration.png"
            alt="Certificate Illustration"
            width={500}
            height={500}
            className="w-full h-auto drop-shadow-xl"
            priority
          />
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="py-12 sm:py-16 px-4">
        <h3 className="text-center text-[#0D1B3E] text-base sm:text-lg font-medium mb-8">
          Trusted by Institutions & Organizations
        </h3>

        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 grayscale opacity-60">
          <Image src="/logo1.png" alt="logo" width={120} height={40} />
          <Image src="/logo2.png" alt="logo" width={120} height={40} />
          <Image src="/logo3.png" alt="logo" width={120} height={40} />
          <Image src="/logo4.png" alt="logo" width={120} height={40} />
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-16 sm:py-24 bg-white px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#0D1B3E] mb-12">
          Why Choose CertifyPro?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          gap-8 max-w-7xl mx-auto">

          {[
            {
              title: "Instant Certificates",
              color: "#4C6FFF",
              desc: "Create beautifully designed certificates instantly."
            },
            {
              title: "Automated Tracking",
              color: "#A259FF",
              desc: "Track issued certificates and verification logs."
            },
            {
              title: "Secure & Reliable",
              color: "#4C6FFF",
              desc: "Industry-level encryption keeps data safe."
            }
          ].map((f, i) => (
            <div key={i}
              className="bg-white shadow-md p-8 rounded-2xl 
              hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold mb-4" style={{ color: f.color }}>
                {f.title}
              </h3>
              <p className="text-[#4A5568]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 sm:py-24 bg-[#F5F7FF] px-4">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-[#0D1B3E] mb-12">
          How It Works
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 
          gap-8 max-w-7xl mx-auto text-center">

          {["Create", "Generate", "Deliver"].map((step, i) => (
            <div key={i} className="p-6">
              <h3 className="text-2xl font-bold text-[#4C6FFF] mb-3">
                {i + 1}. {step}
              </h3>
              <p className="text-[#4A5568]">
                {step === "Create" && "Upload user data or connect your system."}
                {step === "Generate" && "Generate certificates in bulk instantly."}
                {step === "Deliver" && "Send certificates via email or shareable link."}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-white text-center px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-[#0D1B3E] mb-4">
          Start Issuing Certificates Today
        </h2>

        <p className="text-[#4A5568] max-w-xl mx-auto mb-8">
          Create your free account and start generating certificates in minutes — no credit card required.
        </p>

        <button className="px-10 py-4 rounded-full bg-[#4C6FFF] text-white 
          font-semibold hover:bg-[#3A59DB] transition shadow-md">
          Create Free Account
        </button>
      </section>
    </div>
  );
}
