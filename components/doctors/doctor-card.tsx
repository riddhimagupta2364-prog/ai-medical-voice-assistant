import Link from "next/link";

import { Button } from "@/components/ui/button";
import type { SpecialistDoctor } from "@/lib/constants/doctors";
import { cn } from "@/lib/utils";

import DoctorPortrait from "./doctor-portrait";

type DoctorCardProps = {
  doctor: SpecialistDoctor;
  priorityImage?: boolean;
};

export default function DoctorCard({
  doctor,
  priorityImage = false,
}: DoctorCardProps) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card",
        "shadow-sm transition-shadow duration-200 hover:shadow-md"
      )}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
        <DoctorPortrait
          slug={doctor.slug}
          src={doctor.image}
          alt={`${doctor.name}, ${doctor.specialty}`}
          variant="card"
          priority={priorityImage}
        />
        {doctor.premium && (
          <span className="absolute right-3 top-3 z-10 rounded-full bg-primary/90 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-foreground backdrop-blur-sm">
            Premium
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="space-y-0.5">
          <h3 className="line-clamp-1 text-base font-semibold text-foreground">
            {doctor.name}
          </h3>
          <p className="text-sm font-medium text-emerald-600">{doctor.specialty}</p>
        </div>

        <p className="line-clamp-2 flex-1 text-sm leading-snug text-muted-foreground">
          {doctor.description}
        </p>

        <Button asChild className="mt-1 w-full rounded-xl" size="lg">
          <Link href={`/dashboard/consultation/${doctor.slug}`}>Consult</Link>
        </Button>
      </div>
    </article>
  );
}
