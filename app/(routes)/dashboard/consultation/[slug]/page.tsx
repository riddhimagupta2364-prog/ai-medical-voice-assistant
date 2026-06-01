import { notFound } from "next/navigation";

import VoiceConsultation from "@/components/consultation/voice-consultation";
import { getDoctorBySlug } from "@/lib/constants/doctors";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ConsultationPage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = getDoctorBySlug(slug);

  if (!doctor) {
    notFound();
  }

  return <VoiceConsultation doctor={doctor} />;
}
