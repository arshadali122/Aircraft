import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  id?: string;
  background?: "default" | "muted" | "dark";
}

export default function Section({ 
  children, 
  className, 
  id, 
  background = "default",
  ...props 
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 md:py-32",
        background === "muted" && "bg-muted",
        background === "dark" && "bg-slate-950 text-white",
        className
      )}
      {...props}
    >
      <div className="container mx-auto px-4 md:px-6">
        {children}
      </div>
    </section>
  );
}
