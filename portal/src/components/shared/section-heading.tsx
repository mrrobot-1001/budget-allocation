import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
} & React.HTMLAttributes<HTMLDivElement>;

export function SectionHeading({ title, subtitle, align = "center", className, ...props }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className
      )}
      {...props}
    >
      <p className="text-xs uppercase tracking-[0.4em] text-primary/70">{subtitle}</p>
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
    </div>
  );
}
