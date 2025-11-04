"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Moon, SunMedium, LogIn } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Cabinet", href: "/cabinet" },
  { label: "Events", href: "/events" },
  { label: "Announcements", href: "/announcements" },
  { label: "Feedback", href: "/feedback" },
];

export function Navbar() {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 overflow-hidden rounded-2xl bg-gradient-to-br from-[#673ab7] via-[#fbc02d] to-[#2196f3] p-[2px] shadow-[0_10px_30px_rgba(81,45,168,0.35)]">
            <div className="flex h-full w-full items-center justify-center rounded-2xl bg-background">
              <Image src="/logo.svg" alt="Bennett University" width={40} height={40} />
            </div>
          </div>
          <div className="hidden flex-col leading-none sm:flex">
            <span className="text-xs uppercase tracking-[0.4em] text-muted-foreground">Bennett University</span>
            <span className="text-lg font-semibold text-foreground">Student Cabinet Portal</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-muted/60 px-1 py-1 sm:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-5 py-2 text-sm font-medium transition-all",
                "hover:text-primary",
                isActive(link.href) &&
                  "bg-background text-primary shadow-[0_12px_30px_rgba(81,45,168,0.28)]"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <Button asChild variant="secondary" size="sm">
            <Link href="/admin">
              <LogIn className="mr-2 h-4 w-4" /> Login
            </Link>
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
