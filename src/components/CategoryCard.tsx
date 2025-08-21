import { Link } from "react-router-dom";
import SlideUp from "@/components/animations/SlideUp";

interface CategoryCardProps {
  image: string;
  title: string;
  subtitle: string;
  link: string;
}

/**
 * CategoryCard Component - Displays category information with image and link
 * Features: Hover animations, responsive design, and proper navigation
 */
const CategoryCard = ({ image, title, subtitle, link }: CategoryCardProps) => {
  return (
    <SlideUp distance={16} duration={0.2} className="group">
      <Link to={link} className="block">
        <div className="amazon-card overflow-hidden">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
          </div>
          {/* Content */}
          <div className="p-4">
            <h3 className="font-semibold text-foreground text-sm mb-1 line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted text-xs">
              {subtitle}
            </p>
          </div>
        </div>
      </Link>
    </SlideUp>
  );
};

export default CategoryCard;