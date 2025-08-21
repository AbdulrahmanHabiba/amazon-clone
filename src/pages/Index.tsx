import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import CategoryCard from "@/components/CategoryCard";
import { useCategoriesWithImages } from "@/hooks/useProducts";
import SlideUp from "@/components/animations/SlideUp";

const Index = () => {
  const { data: categories } = useCategoriesWithImages();

  // Sample product data with real images
  const homeStyleProducts = [
    {
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      title: "Cushion covers, bedsheets & more",
      subtitle: "Up to 60% off"
    },
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop", 
      title: "Figurines, vases & more",
      subtitle: "Up to 60% off"
    },
    {
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      title: "Home storage",
      subtitle: "Up to 60% off"
    },
    {
      image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=300&fit=crop",
      title: "Lighting solutions", 
      subtitle: "Up to 60% off"
    }
  ];

  const applianceProducts = [
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
      title: "Air Conditioners",
      subtitle: "Up to 55% off"
    },
    {
      image: "https://images.unsplash.com/photo-1571172964276-91faaa704e1f?w=400&h=300&fit=crop",
      title: "Refrigerators", 
      subtitle: "Up to 55% off"
    },
    {
      image: "https://images.unsplash.com/photo-1610557892470-55d9e80c0bce?w=400&h=300&fit=crop",
      title: "Microwaves",
      subtitle: "Up to 55% off"
    },
    {
      image: "https://images.unsplash.com/photo-1626806787461-102c0bfaaea1?w=400&h=300&fit=crop",
      title: "Washing machines",
      subtitle: "Up to 55% off"
    }
  ];

  const headphoneProducts = [
    {
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop", 
      title: "Premium Headphones",
      subtitle: "Starting ₹249"
    },
    {
      image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop",
      title: "Wireless Earbuds",
      subtitle: "Starting ₹349"
    },
    {
      image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop",
      title: "Gaming Headsets",
      subtitle: "Starting ₹649"
    },
    {
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop", 
      title: "Studio Monitors", 
      subtitle: "Starting ₹349"
    }
  ];

  const amazonBrandsProducts = [
    {
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      title: "Home storage & more",
      subtitle: "Starting ₹299"
    },
    {
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      title: "Storage racks",
      subtitle: "Up to 60% off"
    },
    {
      image: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=400&h=300&fit=crop",
      title: "Toys & games",
      subtitle: "Starting ₹99"
    },
    {
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop",
      title: "Jackets, dresses & more",
      subtitle: "Up to 60% off"
    }
  ];

  return (
    <div className="bg-background">
      {/* Hero Section */}
      <Hero />

      {/* Main Content */}
      <div className="amazon-container py-8 space-y-12">
        {/* Categories Section */}
        {categories && (
          <section>
            <h2 className="text-2xl font-bold text-foreground mb-6">Shop by Category</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {categories.map((category, idx) => (
                <SlideUp key={category.id} delay={idx * 0.04} duration={0.25}>
                  <CategoryCard
                    image={category.image}
                    title={category.name}
                    subtitle={`${category.productCount} products`}
                    link={`/products?category=${category.id}`}
                  />
                </SlideUp>
              ))}
            </div>
          </section>
        )}

        {/* Home Style Products */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Home Style</h2>
            <Link 
              to="/products" 
              className="text-primary hover:text-primary-hover font-medium"
            >
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {homeStyleProducts.map((product, idx) => (
              <SlideUp key={idx} delay={idx * 0.04} duration={0.25}>
                <CategoryCard
                  image={product.image}
                  title={product.title}
                  subtitle={product.subtitle}
                  link="/products"
                />
              </SlideUp>
            ))}
          </div>
        </section>

        {/* Appliances */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Appliances</h2>
            <Link 
              to="/products" 
              className="text-primary hover:text-primary-hover font-medium"
            >
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {applianceProducts.map((product, idx) => (
              <SlideUp key={idx} delay={idx * 0.04} duration={0.25}>
                <CategoryCard
                  image={product.image}
                  title={product.title}
                  subtitle={product.subtitle}
                  link="/products"
                />
              </SlideUp>
            ))}
          </div>
        </section>

        {/* Headphones */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Audio & Headphones</h2>
            <Link 
              to="/products" 
              className="text-primary hover:text-primary-hover font-medium"
            >
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {headphoneProducts.map((product, idx) => (
              <SlideUp key={idx} delay={idx * 0.04} duration={0.25}>
                <CategoryCard
                  image={product.image}
                  title={product.title}
                  subtitle={product.subtitle}
                  link="/products"
                />
              </SlideUp>
            ))}
          </div>
        </section>

        {/* Amazon Brands */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Amazon Brands</h2>
            <Link 
              to="/products" 
              className="text-primary hover:text-primary-hover font-medium"
            >
              See all
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {amazonBrandsProducts.map((product, idx) => (
              <SlideUp key={idx} delay={idx * 0.04} duration={0.25}>
                <CategoryCard
                  image={product.image}
                  title={product.title}
                  subtitle={product.subtitle}
                  link="/products"
                />
              </SlideUp>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Index;
