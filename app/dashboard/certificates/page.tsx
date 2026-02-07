"use client";

import Link from "next/link";

export default function CertificateListPage() {
  const certificates = [
    { id: 1, name: "React Bootcamp", issuedOn: "2025-11-01", status: "Valid" },
    { id: 2, name: "Fullstack JS", issuedOn: "2025-10-15", status: "Valid" },
    { id: 3, name: "Next.js Advanced", issuedOn: "2025-09-30", status: "Expired" },
  ];

  return (
    <div className="min-h-screen flex bg-[#F5F7FF]">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 flex flex-col gap-6">
        <h2 className="text-xl font-bold text-[#4C6FFF]">Dashboard</h2>
        <nav className="flex flex-col gap-3">
          <Link href="/dashboard" className="text-[#4A5568] hover:text-[#4C6FFF] transition">Home</Link>
          <Link href="/dashboard/certificates" className="text-[#4C6FFF] font-semibold">My Certificates</Link>
          <Link href="/dashboard/profile" className="text-[#4A5568] hover:text-[#4C6FFF] transition">Profile</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0D1B3E] mb-6">My Certificates</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white p-6 rounded-2xl shadow-md flex flex-col justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#0D1B3E]">{cert.name}</h2>
                <p className="text-gray-500 mt-1">Issued On: {cert.issuedOn}</p>
                <p className={`mt-2 font-semibold ${cert.status === "Valid" ? "text-green-500" : "text-red-500"}`}>
                  {cert.status}
                </p>
              </div>
              <div className="mt-4 flex gap-2">
                <button className="flex-1 px-3 py-2 rounded-lg bg-[#4C6FFF] text-white hover:opacity-90 transition">View</button>
                <button className="flex-1 px-3 py-2 rounded-lg bg-[#A259FF] text-white hover:opacity-90 transition">Download</button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
