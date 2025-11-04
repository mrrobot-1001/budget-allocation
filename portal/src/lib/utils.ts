import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function gradientBackground() {
  return "bg-[radial-gradient(circle_at_top,_rgba(103,58,183,0.3),_transparent_60%),radial-gradient(circle_at_bottom,_rgba(33,150,243,0.2),_transparent_55%),linear-gradient(135deg,#673ab7,#fbc02d,#2196f3)]";
}

export const formatDate = (value: string | Date) => {
  const date = typeof value === "string" ? new Date(value) : value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
};
