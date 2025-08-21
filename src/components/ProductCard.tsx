import { Link } from "react-router-dom";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/types";
import SlideUp from "@/components/animations/SlideUp";

interface ProductCardProps {
  product: Product;
}

/**
 * ProductCard Component - Displays product information in a card format
 * Features: Hover animations, rating display, and action buttons
 */
const ProductCard = ({ product }: ProductCardProps) => {
  const { id, title, price, image, rating } = product;

  return (
    <SlideUp distance={16} duration={0.2} className="group">
      <div className="amazon-card overflow-hidden h-full flex flex-col">
        {/* Image Container */}
        <div className=" aspect-square overflow-hidden">
          <Link to={`/product/${id}`}>
            <img
              src={image}
              alt={title}
              className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          {/* Quick Action Buttons */}
          <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white shadow-md"
            >
              <Heart className="w-4 h-4" />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="w-8 h-8 p-0 rounded-full bg-white/90 hover:bg-white shadow-md"
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
          </div>
        </div>
        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <Link to={`/product/${id}`} className="flex-1">
            <h3 className="font-medium text-foreground text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, index) => (
                <Star
                  key={index}
                  className={`w-3 h-3 ${
                    index < Math.floor(rating.rate)
                      ? 'fill-current text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted ml-1">
              ({rating.count})
            </span>
          </div>
          {/* Price */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-lg font-bold text-foreground">
              ${price.toFixed(2)}
            </span>
          </div>
          {/* Add to Cart Button */}
          <Button 
            className="w-full bg-primary hover:bg-primary-hover text-primary-foreground"
            size="sm"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </SlideUp>
  );
};

export default ProductCard;