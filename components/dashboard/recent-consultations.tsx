import Link from "next/link";

import { Button } from "@/components/ui/button";
import { getDoctorBySlug } from "@/lib/constants/doctors";

type Consultation = {
  id: number;
  doctorSlug: string;
  doctorName: string;
  summary: string | null;
  createdAt: Date;
};

type RecentConsultationsProps = {
  consultations: Consultation[];
};

export default function RecentConsultations({
  consultations,
}: RecentConsultationsProps) {
  if (consultations.length === 0) return null;

  return (
    <div className="divide-y divide-border">
      {consultations.map((item) => {
        const doctor = getDoctorBySlug(item.doctorSlug);
        const preview = item.summary
          ?.split("\n")[0]
          ?.replace(/^(user|assistant):\s*/i, "");

        return (
          <div
            key={item.id}
            className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 space-y-1">
              <p className="font-semibold text-foreground">{item.doctorName}</p>
              <p className="text-xs text-muted-foreground">
                {new Date(item.createdAt).toLocaleString()}
              </p>
              {preview && (
                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {preview}
                </p>
              )}
            </div>
            {doctor && (
              <Button asChild variant="default" size="sm" className="shrink-0">
                <Link href={`/dashboard/consultation/${doctor.slug}`}>
                  Consult again
                </Link>
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}
