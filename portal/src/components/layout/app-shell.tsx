"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/navbar/navbar";
import { Footer } from "@/components/layout/footer/footer";
import { cn } from "@/lib/utils";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <motion.main
        key={pathname}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -16 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={cn(
          "flex-1 px-4 pb-16 pt-28 sm:px-6 md:px-12 lg:px-20 xl:px-28",
          "bg-[radial-gradient(circle_at_top_left,_rgba(103,58,183,0.12),_transparent_40%),radial-gradient(circle_at_bottom_right,_rgba(33,150,243,0.12),_transparent_45%)]"
        )}
      >
        {children}
      </motion.main>
      <Footer />
    </div>
  );
}
