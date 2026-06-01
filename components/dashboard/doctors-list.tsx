import DoctorCard from "@/components/doctors/doctor-card";
import { specialistDoctors } from "@/lib/constants/doctors";

export default function DoctorsList() {
  return (
    <section className="mt-14">
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          AI Specialist Doctors
        </h2>
        
        <p className="text-sm text-muted-foreground">
          Choose a specialist and start a voice consultation anytime.
        </p>
      </div>

      <ul className="grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5">
        {specialistDoctors.map((doctor, index) => (
          <li key={doctor.slug} className="min-w-0">
            <DoctorCard doctor={doctor} priorityImage={index < 5} />
          </li>
        ))}
      </ul>
    </section>
  );
}
