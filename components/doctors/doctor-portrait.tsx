"use client";

import Image from "next/image";
import { useState } from "react";

import { doctorImagePath } from "@/lib/constants/doctors";
import { cn } from "@/lib/utils";

const PORTRAIT_QUALITY = 90;

type DoctorPortraitProps = {
  slug: string;
  src: string;
  alt: string;
  variant: "card" | "avatar";
  priority?: boolean;
  className?: string;
};

export default function DoctorPortrait({
  slug,
  src,
  alt,
  variant,
  priority = false,
  className,
}: DoctorPortraitProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const fallbackSrc = doctorImagePath(slug, "svg");

  const imageClass = cn(
    "h-full w-full object-cover object-[center_20%]",
    className
  );

  const handleError = () => {
    if (imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  if (variant === "avatar") {
    return (
      <Image
        src={imgSrc}
        alt={alt}
        width={72}
        height={72}
        quality={PORTRAIT_QUALITY}
        sizes="72px"
        priority={priority}
        onError={handleError}
        className={imageClass}
      />
    );
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      quality={PORTRAIT_QUALITY}
      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
      priority={priority}
      onError={handleError}
      className={imageClass}
    />
  );
}
