import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, ArrowLeft, Truck, Shield, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

const fetchProduct = async (id: string): Promise<Product> => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  return response.json();
};

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  
  const { data: product, isLoading, error } = useQuery({
    queryKey: ['product', id],
    queryFn: () => fetchProduct(id!),
    enabled: !!id,
  });

  if (error) {
    return (
      <div className="min-h-screen flex flex-col">
        
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Product not found</h2>
            <p className="text-muted mb-4">The product you're looking for doesn't exist.</p>
            <Link to="/products">
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Products
              </Button>
            </Link>
          </div>
        </div>
        
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col">
        
        <div className="flex-1 bg-background">
          <div className="amazon-container py-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-secondary animate-pulse rounded"></div>
              <div className="space-y-4">
                <div className="h-8 bg-secondary animate-pulse rounded"></div>
                <div className="h-4 bg-secondary animate-pulse rounded w-3/4"></div>
                <div className="h-6 bg-secondary animate-pulse rounded w-1/4"></div>
                <div className="space-y-2">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-4 bg-secondary animate-pulse rounded"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    );
  }

  if (!product) return null;

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <Star
        key={index}
        className={`w-4 h-4 ${
          index < Math.floor(rating)
            ? 'fill-yellow-400 text-yellow-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <div className="min-h-screen flex flex-col">
      
      
      <main className="flex-1 bg-background">
        <div className="amazon-container py-6">
          {/* Breadcrumb */}
          <nav className="mb-6">
            <ol className="flex items-center space-x-2 text-sm text-muted">
              <li><Link to="/" className="hover:text-primary">Home</Link></li>
              <li>/</li>
              <li><Link to="/products" className="hover:text-primary">Products</Link></li>
              <li>/</li>
              <li className="text-foreground capitalize">{product.category}</li>
            </ol>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {/* Product Image */}
            <div className="space-y-4">
              <div className="aspect-square bg-background border border-border-light rounded-lg overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain p-8"
                />
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <Badge variant="secondary" className="mb-2 capitalize">
                  {product.category}
                </Badge>
                <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
                  {product.title}
                </h1>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {renderStars(product.rating.rate)}
                  </div>
                  <span className="text-sm text-muted">
                    {product.rating.rate} ({product.rating.count} reviews)
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="border-t border-border-light pt-6">
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-3xl font-bold text-error">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-sm text-muted line-through">
                    ${(product.price * 1.2).toFixed(2)}
                  </span>
                  <Badge variant="destructive" className="text-xs">
                    Save 20%
                  </Badge>
                </div>
              </div>

              {/* Description */}
              <div className="border-t border-border-light pt-6">
                <h3 className="font-semibold text-foreground mb-2">Description</h3>
                <p className="text-muted leading-relaxed">{product.description}</p>
              </div>

              {/* Actions */}
              <div className="border-t border-border-light pt-6 space-y-4">
                <div className="flex gap-3">
                  <Button size="lg" className="flex-1">
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="lg">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>

                <Button variant="secondary" size="lg" className="w-full">
                  Buy Now
                </Button>
              </div>

              {/* Features */}
              <div className="border-t border-border-light pt-6">
                <div className="grid grid-cols-1 gap-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Truck className="h-5 w-5 text-primary" />
                    <span>Free delivery on orders over $25</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>1-year warranty included</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <RotateCcw className="h-5 w-5 text-primary" />
                    <span>30-day return policy</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      
    </div>
  );
};

export default ProductDetail;