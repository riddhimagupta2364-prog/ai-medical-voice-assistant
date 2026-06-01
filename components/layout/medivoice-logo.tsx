export default function MediVoiceLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="relative flex h-9 w-9 items-center justify-center">
        <svg viewBox="0 0 36 36" fill="none" className="h-9 w-9" aria-hidden>
          <circle cx="18" cy="18" r="17" fill="#10B981" fillOpacity="0.15" />
          <path
            d="M18 8v20M8 18h20"
            stroke="#10B981"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M10 22c4-6 12-6 16 0"
            stroke="#3B82F6"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <span className="text-lg font-bold tracking-tight text-foreground">
        MediVoice AI
      </span>
    </div>
  );
}
