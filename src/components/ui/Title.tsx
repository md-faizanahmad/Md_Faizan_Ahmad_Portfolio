import { cn } from "@/lib/utils";

interface TitleProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "p";
  variant?: "display" | "section" | "medium" | "default" | "eyebrow";
  className?: string;
}

const variants = {
  display:
    "text-[clamp(5rem,11vw,9rem)] leading-[0.9] tracking-[-0.099em] font-semibold",

  section:
    "text-[clamp(3.5rem,9vw,7rem)] leading-[0.7] tracking-[-0.099em] font-semibold",

  medium:
    "text-[clamp(2.5rem,5vw,4rem)] leading-[0.9] tracking-[-0.099em] font-semibold",

  default: "text-3xl font-bold tracking-tight sm:text-3xl",

  eyebrow:
    "mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--muted-foreground)]",
};

export default function Title({
  children,
  as: Tag = "h2",
  variant = "default",
  className,
}: TitleProps) {
  return (
    <Tag
      className={cn(
        "text-[color:var(--foreground)]",
        variants[variant],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
