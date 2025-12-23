import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";

interface ActivityCardProps {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  price?: string;
  category: string;
}

const ActivityCard = ({
  id,
  title,
  description,
  image,
  duration,
  price,
  category,
}: ActivityCardProps) => {
  return (
    <article className="card-beach group overflow-hidden">
      {/* Image */}
      <div className="relative -mx-6 -mt-6 mb-4 overflow-hidden">
        <img
          src={image}
          alt={`${title} activity at Shelly Beach`}
          className="w-full h-48 sm:h-56 object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-xl text-foreground group-hover:text-primary transition-colors">
          {title}
        </h3>
        
        <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
          {description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {duration}
            </span>
            {price && (
              <span className="font-semibold text-foreground">{price}</span>
            )}
          </div>
          
          <Link
            to={`/activities/${id}`}
            className="flex items-center gap-1 text-primary font-medium text-sm hover:gap-2 transition-all"
            aria-label={`Learn more about ${title}`}
          >
            More
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ActivityCard;
