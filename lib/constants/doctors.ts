export type SpecialistDoctor = {
  slug: string;
  name: string;
  specialty: string;
  description: string;
  premium: boolean;
  image: string;
};

export function doctorImagePath(slug: string, format: "jpg" | "svg" = "jpg") {
  return `/doctors/${slug}.${format}`;
}

export const specialistDoctors: SpecialistDoctor[] = [
  {
    slug: "general-physician",
    name: "Dr. James Wilson",
    specialty: "General Physician",
    description: "Helps with everyday health concerns and common issues.",
    premium: false,
    image: doctorImagePath("general-physician"),
  },
  {
    slug: "pediatrician",
    name: "Dr. Emily Chen",
    specialty: "Pediatrician",
    description: "Expert in children's health, from babies to teens.",
    premium: true,
    image: doctorImagePath("pediatrician"),
  },
  {
    slug: "dermatologist",
    name: "Dr. Priya Sharma",
    specialty: "Dermatologist",
    description: "Handles skin issues like rashes, acne, or infections.",
    premium: true,
    image: doctorImagePath("dermatologist"),
  },
  {
    slug: "psychologist",
    name: "Dr. Michael Torres",
    specialty: "Psychologist",
    description: "Supports mental health and emotional well-being.",
    premium: true,
    image: doctorImagePath("psychologist"),
  },
  {
    slug: "nutritionist",
    name: "Dr. Anna Kowalski",
    specialty: "Nutritionist",
    description: "Provides advice on healthy eating and weight management.",
    premium: true,
    image: doctorImagePath("nutritionist"),
  },
  {
    slug: "cardiologist",
    name: "Dr. Robert Hayes",
    specialty: "Cardiologist",
    description: "Focuses on heart health and blood pressure concerns.",
    premium: true,
    image: doctorImagePath("cardiologist"),
  },
  {
    slug: "ent-specialist",
    name: "Dr. Lisa Nguyen",
    specialty: "ENT Specialist",
    description: "Handles ear, nose, and throat-related problems.",
    premium: true,
    image: doctorImagePath("ent-specialist"),
  },
  {
    slug: "orthopedic",
    name: "Dr. David Brooks",
    specialty: "Orthopedic",
    description: "Helps with bone, joint, and muscle-related issues.",
    premium: true,
    image: doctorImagePath("orthopedic"),
  },
  {
    slug: "gynecologist",
    name: "Dr. Sarah Mitchell",
    specialty: "Gynecologist",
    description: "Cares for women's reproductive and hormonal health.",
    premium: true,
    image: doctorImagePath("gynecologist"),
  },
  {
    slug: "dentist",
    name: "Dr. Kevin Park",
    specialty: "Dentist",
    description: "Handles oral hygiene and dental problems.",
    premium: true,
    image: doctorImagePath("dentist"),
  },
];

export function getDoctorBySlug(slug: string) {
  return specialistDoctors.find((doctor) => doctor.slug === slug);
}

export const defaultDoctorSlug = "general-physician";
