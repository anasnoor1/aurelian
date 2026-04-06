import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const variants = {
  default: "bg-primary text-primary-foreground shadow hover:opacity-90",
  gold: "bg-primary text-primary-foreground tracking-[0.2em] uppercase text-xs font-semibold hover:shadow-[0_0_30px_rgba(200,170,100,0.3)] hover:scale-105",
  "gold-outline": "border border-gold-subtle text-foreground tracking-[0.2em] uppercase text-xs font-semibold hover:bg-primary/10 hover:border-primary",
};

const sizes = {
  default: "h-9 px-4 py-2",
  lg: "h-12 rounded-md px-10 py-3",
  xl: "h-14 rounded-md px-12 py-4",
};

export default function Button({ children, variant = "default", size = "default", className = "", ...props }) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all duration-300 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
        variants[variant] || variants.default,
        sizes[size] || sizes.default,
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
