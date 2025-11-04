import Link from "next/link";
import { cn } from "@/lib/utils";

const footerLinks = [
  { label: "Cabinet", href: "/cabinet" },
  { label: "Events", href: "/events" },
  { label: "Announcements", href: "/announcements" },
  { label: "Feedback", href: "/feedback" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-background/80">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6 md:px-10">
        <div>
          <p className="text-lg font-semibold text-foreground">Bennett University Student Cabinet Portal</p>
          <p className="text-sm text-muted-foreground">© Bennett University 2025. All rights reserved.</p>
        </div>
        <nav className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          {footerLinks.map((link) => (
            <Link key={link.href} href={link.href} className={cn("transition hover:text-primary")}> 
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
