"use client";
import Link from "next/link";
import doctors from "../data/doctors.json";
import { useState } from "react";
interface Doctor {
  id: number;
  name: string;
  specialty: string;
  city: string;
  consultationFee: number;
  experience: number;
  qualification: string;
}
export default function DoctorsSection() {
    const [searchTerm, setSearchTerm] = useState("");
const [selectedSpecialty, setSelectedSpecialty] = useState("All");
const specialties = [
  "All",
  ...Array.from(new Set(doctors.map((doctor) => doctor.specialty))),
];

const filteredDoctors = doctors.filter((doctor) => {
  const matchesSearch =
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesSpecialty =
    selectedSpecialty === "All" ||
    doctor.specialty === selectedSpecialty;

  return matchesSearch && matchesSpecialty;
});
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">

      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-blue-950">
          Meet Our Qualified Doctors
        </h2>

        <p className="text-gray-600 mt-3">
          Find experienced medical professionals in Ibadan.
        </p>
      </div>
<div className="flex flex-col md:flex-row gap-4 mb-8">

  <input
    type="text"
    placeholder="Search by doctor name or specialty..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-teal-500"
  />

  <select
    value={selectedSpecialty}
    onChange={(e) => setSelectedSpecialty(e.target.value)}
    className="border border-gray-300 rounded-lg px-4 py-3 bg-white"
  >
    {specialties.map((specialty) => (
      <option key={specialty} value={specialty}>
        {specialty}
      </option>
    ))}
  </select>

</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

       {filteredDoctors.map((doctor: Doctor) => (
          <div
            key={doctor.id}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
          >
            <h3 className="text-xl font-bold text-blue-950">
              {doctor.name}
            </h3>

            <p className="text-teal-600 font-medium mt-2">
              {doctor.specialty}
            </p>

            <p className="text-gray-600 mt-3">
              {doctor.qualification}
            </p>

            <p className="text-gray-600 mt-2">
              {doctor.experience} years of experience
            </p>

            <p className="text-gray-600 mt-2">
              {doctor.city}
            </p>

            <p className="text-blue-950 font-bold mt-4">
              ₦{doctor.consultationFee.toLocaleString()}
            </p>

           <Link
  href={`/doctors/${doctor.id}`}
  className="block w-full text-center bg-blue-900 text-white rounded-lg py-3 mt-4 hover:bg-blue-800"
>
  View Profile
</Link>
          </div>
        ))}
{filteredDoctors.length === 0 && (
  <p className="text-gray-500 col-span-full text-center py-8">
    No doctors found. Try another search.
  </p>
)}
      </div>
    </section>
  );
}