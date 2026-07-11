import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes } from "react";

type BaseProps = {
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
  href?: string;
  className?: string;
};

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps>;

const base =
  "inline-flex items-center justify-center rounded-full font-medium transition-colors focus-ring disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  secondary:
    "bg-white text-ink border border-border hover:border-brand hover:text-brand",
};

const sizes = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  className,
  children,
  ...props
}: ButtonProps & { children: React.ReactNode }) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
