"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Users2, CalendarDays, Megaphone } from "lucide-react";

const adminLinks = [
  { label: "Cabinet Members", href: "/admin/dashboard", icon: Users2 },
  { label: "Events", href: "/admin/dashboard/events", icon: CalendarDays },
  { label: "Announcements", href: "/admin/dashboard/announcements", icon: Megaphone },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-28 hidden h-[calc(100vh-8rem)] w-64 flex-shrink-0 rounded-[var(--radius)] border border-border/60 bg-background/90 p-6 shadow-[0_18px_45px_rgba(81,45,168,0.18)] backdrop-blur-xl lg:flex">
      <nav className="flex w-full flex-col gap-2">
        {adminLinks.map(({ label, href, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-[calc(var(--radius)-6px)] px-4 py-3 text-sm font-medium transition",
                active
                  ? "bg-gradient-to-r from-[#673ab7] via-[#fbc02d] to-[#2196f3] text-white shadow-[0_12px_35px_rgba(81,45,168,0.35)]"
                  : "text-muted-foreground hover:bg-muted hover:text-primary"
              )}
            >
              <Icon className="h-5 w-5" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
