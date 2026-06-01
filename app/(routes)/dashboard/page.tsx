import Link from "next/link";

import DoctorsList from "@/components/dashboard/doctors-list";
import EmptyConsultations from "@/components/dashboard/empty-consultations";
import RecentConsultations from "@/components/dashboard/recent-consultations";
import { Button } from "@/components/ui/button";
import { defaultDoctorSlug } from "@/lib/constants/doctors";
import { getUserConsultations } from "@/lib/consultations";

export default async function DashboardPage() {
  const consultations = await getUserConsultations();
  const hasConsultations = consultations.length > 0;

  return (
    <div className="space-y-14">
      <section>
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-1">
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              My dashboard
            </h1>
            <p className="text-sm text-muted-foreground">
              Review past sessions or start a new consultation.
            </p>
          </div>
          <Button asChild size="lg" className="w-full shrink-0 sm:w-auto">
            <Link href={`/dashboard/consultation/${defaultDoctorSlug}`}>
              Start consultation
            </Link>
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          {hasConsultations ? (
            <RecentConsultations consultations={consultations} />
          ) : (
            <EmptyConsultations
              action={
                <Button asChild>
                  <Link href={`/dashboard/consultation/${defaultDoctorSlug}`}>
                    Consult general physician
                  </Link>
                </Button>
              }
            />
          )}
        </div>
      </section>

      <DoctorsList />
    </div>
  );
}
