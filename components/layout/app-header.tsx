import Link from "next/link";
import { UserButton } from "@clerk/nextjs";

import MediVoiceLogo from "@/components/layout/medivoice-logo";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
];

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="shrink-0">
          <MediVoiceLogo />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <UserButton
          appearance={{
            elements: {
              avatarBox: "h-9 w-9 ring-2 ring-border",
            },
          }}
        />
      </div>
    </header>
  );
}
