// app/dashboard/page.tsx
"use client";

import Link from "next/link";

export default function DashboardPage() {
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
          <Link href="/dashboard/certificates" className="text-[#4A5568] hover:text-[#4C6FFF] transition">My Certificates</Link>
          <Link href="/dashboard/profile" className="text-[#4A5568] hover:text-[#4C6FFF] transition">Profile</Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-[#0D1B3E] mb-6">Welcome, Omkar!</h1>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h3 className="text-[#0D1B3E] font-semibold">Total Certificates</h3>
            <p className="text-2xl font-bold text-[#4C6FFF] mt-2">15</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h3 className="text-[#0D1B3E] font-semibold">Valid Certificates</h3>
            <p className="text-2xl font-bold text-[#4C6FFF] mt-2">12</p>
          </div>
          <div className="bg-white p-5 rounded-2xl shadow-md">
            <h3 className="text-[#0D1B3E] font-semibold">Expired Certificates</h3>
            <p className="text-2xl font-bold text-[#FF4C4C] mt-2">3</p>
          </div>
        </div>

        {/* Certificates Table */}
        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-2xl font-bold text-[#0D1B3E] mb-4">My Certificates</h2>
          <table className="w-full text-left">
            <thead className="border-b border-gray-200">
              <tr>
                <th className="pb-2">Certificate Name</th>
                <th className="pb-2">Issued On</th>
                <th className="pb-2">Status</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((cert) => (
                <tr key={cert.id} className="border-b border-gray-100 hover:bg-gray-50 transition">
                  <td className="py-3">{cert.name}</td>
                  <td className="py-3">{cert.issuedOn}</td>
                  <td className={`py-3 font-semibold ${cert.status === "Valid" ? "text-green-500" : "text-red-500"}`}>
                    {cert.status}
                  </td>
                  <td className="py-3 flex gap-2">
                    <button className="px-3 py-1 rounded-lg bg-[#4C6FFF] text-white hover:opacity-90 transition">View</button>
                    <button className="px-3 py-1 rounded-lg bg-[#A259FF] text-white hover:opacity-90 transition">Download</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
