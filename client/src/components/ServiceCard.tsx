import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  title: string;
  description: string;
  image?: string;
  icon?: React.ReactNode;
  className?: string;
}

export default function ServiceCard({ title, description, image, icon, className }: ServiceCardProps) {
  return (
    <Card className={cn(
      "group overflow-hidden border-none shadow-none bg-card/50 hover:bg-card transition-all duration-300 hover:shadow-xl",
      className
    )}>
      <div className="aspect-[4/3] relative overflow-hidden">
        {image ? (
          <>
            <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500 z-10" />
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
            />
          </>
        ) : (
          <div className="w-full h-full bg-muted flex items-center justify-center text-muted-foreground">
            {icon}
          </div>
        )}
      </div>
      <CardHeader className="pb-2 pt-6">
        <CardTitle className="font-heading text-xl font-bold text-primary group-hover:text-blue-600 transition-colors">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed mb-4">
          {description}
        </p>
        <div className="flex items-center text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
          Learn More <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </CardContent>
    </Card>
  );
}
