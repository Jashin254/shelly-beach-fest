import { Link } from "react-router-dom";
import { ArrowRight, LucideIcon } from "lucide-react";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  href: string;
  variant?: "default" | "accent";
}

const FeatureCard = ({
  title,
  description,
  icon: Icon,
  href,
  variant = "default",
}: FeatureCardProps) => {
  return (
    <Link
      to={href}
      className={`card-beach group block ${
        variant === "accent" ? "bg-gradient-sunset" : ""
      }`}
    >
      {/* Icon */}
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 ${
          variant === "accent"
            ? "bg-accent text-accent-foreground"
            : "bg-primary/10 text-primary"
        }`}
      >
        <Icon className="w-7 h-7" />
      </div>

      {/* Content */}
      <h3 className="font-display font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        {description}
      </p>

      {/* Link indicator */}
      <span className="inline-flex items-center gap-1 text-primary font-medium text-sm group-hover:gap-2 transition-all">
        Learn more
        <ArrowRight className="w-4 h-4" />
      </span>
    </Link>
  );
};

export default FeatureCard;
