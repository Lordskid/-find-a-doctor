import doctors from "../../../data/doctors.json";
import Link from "next/link";
import { notFound } from "next/navigation";
import AppointmentForm from "../../../components/AppointmentForm";

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  city: string;
  consultationFee: number;
  experience: number;
  qualification: string;
}

export default async function DoctorDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const doctor = doctors.find(
    (item: Doctor) => item.id === Number(id)
  );

  if (!doctor) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-16">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm p-8">

        <Link href="/" className="text-teal-600 hover:underline">
          ← Back to doctors
        </Link>

        <h1 className="text-3xl font-bold text-blue-950 mt-8">
          {doctor.name}
        </h1>

        <p className="text-teal-600 font-semibold mt-2">
          {doctor.specialty}
        </p>

        <div className="mt-8 space-y-4 text-gray-700">
          <p><strong>Qualification:</strong> {doctor.qualification}</p>
          <p><strong>Experience:</strong> {doctor.experience} years</p>
          <p><strong>Location:</strong> {doctor.city}</p>
          <p>
            <strong>Consultation Fee:</strong>{" "}
            ₦{doctor.consultationFee.toLocaleString()}
          </p>
        </div>

        <div className="mt-12">
  <AppointmentForm doctorName={doctor.name} />
</div>

      </div>
    </main>
  );
}