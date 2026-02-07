"use client";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F5F7FF]">

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-24 max-w-6xl mx-auto">
        {/* LEFT */}
        <div className="max-w-xl space-y-6">
          <h1 className="text-5xl font-bold leading-tight text-[#0D1B3E]">
            Deliver Certificates with Confidence
          </h1>

          <p className="text-lg text-[#4A5568] leading-relaxed">
            Generate, manage, and deliver professional certificates instantly. Perfect for
            academies, training institutes, companies, and creators.
          </p>

          <div className="flex items-center gap-4">
            <button className="px-8 py-3 rounded-full bg-[#4C6FFF] text-white font-semibold hover:bg-[#3A59DB] transition">
              Get Started
            </button>

            <button className="px-8 py-3 rounded-full border border-[#A259FF] text-[#A259FF] font-semibold hover:bg-[#F1E8FF] transition">
              Learn More
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="mt-14 md:mt-0">
          <Image
            src="/certificate-illustration.png"
            alt="Certificate Illustration"
            width={450}
            height={450}
            className="drop-shadow-xl"
          />
        </div>
      </section>

      {/* TRUSTED BY SECTION */}
      <section className="py-16">
        <h3 className="text-center text-[#0D1B3E] text-lg font-medium mb-6">
          Trusted by Institutions & Organizations
        </h3>

        <div className="flex items-center justify-center gap-10 grayscale opacity-60">
          <Image src="/logo1.png" alt="logo" width={120} height={40} />
          <Image src="/logo2.png" alt="logo" width={120} height={40} />
          <Image src="/logo3.png" alt="logo" width={120} height={40} />
          <Image src="/logo4.png" alt="logo" width={120} height={40} />
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24 bg-white">
        <h2 className="text-4xl font-bold text-center text-[#0D1B3E] mb-14">
          Why Choose CertifyPro?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-10 max-w-6xl mx-auto">
          {/* CARD 1 */}
          <div className="bg-white shadow-md p-8 rounded-2xl hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-[#4C6FFF] mb-4">
              Instant Certificates
            </h3>
            <p className="text-[#4A5568]">
              Create beautifully designed certificates instantly with customizable templates.
            </p>
          </div>

          {/* CARD 2 */}
          <div className="bg-white shadow-md p-8 rounded-2xl hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-[#A259FF] mb-4">
              Automated Tracking
            </h3>
            <p className="text-[#4A5568]">
              Track user activity, issued certificates, verification logs with ease.
            </p>
          </div>

          {/* CARD 3 */}
          <div className="bg-white shadow-md p-8 rounded-2xl hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold text-[#4C6FFF] mb-4">
              Secure & Reliable
            </h3>
            <p className="text-[#4A5568]">
              Industry-level encryption ensures all data and certificates remain safe.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 bg-[#F5F7FF]">
        <h2 className="text-4xl font-bold text-center text-[#0D1B3E] mb-14">
          How It Works
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-10 max-w-6xl mx-auto">

          <div className="text-center p-6">
            <h3 className="text-2xl font-bold text-[#4C6FFF] mb-3">1. Create</h3>
            <p className="text-[#4A5568]">Upload user data or connect your system.</p>
          </div>

          <div className="text-center p-6">
            <h3 className="text-2xl font-bold text-[#4C6FFF] mb-3">2. Generate</h3>
            <p className="text-[#4A5568]">Generate certificates in bulk instantly.</p>
          </div>

          <div className="text-center p-6">
            <h3 className="text-2xl font-bold text-[#4C6FFF] mb-3">3. Deliver</h3>
            <p className="text-[#4A5568]">Send certificates via email or shareable link.</p>
          </div>

        </div>
      </section>

      {/* CLEAN CTA (LIGHT + PREMIUM) */}
      <section className="py-20 bg-white text-center">
        <h2 className="text-3xl font-bold text-[#0D1B3E] mb-4">
          Start Issuing Certificates Today
        </h2>

        <p className="text-[#4A5568] mb-10">
          Create your free account and start generating certificates in minutes — no credit card required.
        </p>

        <button className="px-10 py-4 rounded-full bg-[#4C6FFF] text-white font-semibold hover:bg-[#3A59DB] transition shadow-md">
          Create Free Account
        </button>
      </section>
    </div>
  );
}
