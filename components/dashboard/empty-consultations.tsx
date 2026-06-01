import type { ReactNode } from "react";

type EmptyConsultationsProps = {
  action?: ReactNode;
};

export default function EmptyConsultations({ action }: EmptyConsultationsProps) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <div className="relative mb-8 flex h-40 w-72 items-center justify-center">
        <div className="absolute inset-0 rounded-3xl bg-emerald-50" />
        <svg
          viewBox="0 0 280 160"
          className="relative h-full w-full"
          aria-hidden
        >
          <ellipse cx="95" cy="130" rx="38" ry="10" fill="#E2E8F0" />
          <rect x="72" y="58" width="46" height="62" rx="22" fill="#10B981" />
          <circle cx="95" cy="48" r="18" fill="#FCD34D" />
          <rect
            x="145"
            y="35"
            width="95"
            height="75"
            rx="10"
            fill="white"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <rect x="155" y="48" width="30" height="30" rx="15" fill="#BFDBFE" />
          <rect x="192" y="52" width="38" height="6" rx="3" fill="#E2E8F0" />
          <rect x="192" y="64" width="28" height="5" rx="2.5" fill="#E2E8F0" />
          <rect x="155" y="88" width="70" height="8" rx="4" fill="#10B981" />
        </svg>
      </div>

      <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        No recent consultations
      </h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        Pick a doctor below or start with our general physician to begin your
        first session.
      </p>
      {action ? <div className="mt-8">{action}</div> : null}
    </div>
  );
}
