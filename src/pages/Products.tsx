import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import ProductsFilterSidebar from "@/components/ProductsFilterSidebar";
import { useProducts, useCategories, useFilteredProducts } from "@/hooks/useProducts";
import { ProductFilters } from "@/types";
import FadeIn from "@/components/animations/FadeIn";
import ZoomIn from "@/components/animations/ZoomIn";

const Products = () => {
  // Filter state management
  const [filters, setFilters] = useState<ProductFilters>({
    searchTerm: "",
    selectedCategory: "all",
    selectedBrands: [],
    minRating: 0,
    priceRange: [0, 1000],
  });

  // Filter sidebar state
  const [isFilterSidebarOpen, setIsFilterSidebarOpen] = useState(false);

  // Data fetching using custom hooks
  const { data: products, isLoading, error } = useProducts();
  const { data: categories } = useCategories();

  // Filter products based on current filters
  const filteredProducts = useFilteredProducts(
    products,
    filters.searchTerm,
    filters.selectedCategory,
    filters.selectedBrands,
    filters.minRating
  );

  // Handle filter changes
  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
  };

  // Handle category selection
  const handleCategoryChange = (category: string) => {
    setFilters(prev => ({ ...prev, selectedCategory: category }));
  };

  // Handle search input
  const handleSearchChange = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, searchTerm }));
  };

  // Toggle filter sidebar on mobile
  const toggleFilterSidebar = () => {
    setIsFilterSidebarOpen(!isFilterSidebarOpen);
  };

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-foreground mb-2">Oops! Something went wrong</h2>
            <p className="text-muted">Failed to load products. Please try again later.</p>
          </div>
      </div>
    );
  }

  return (
    <FadeIn duration={0.4}>
      <div className="amazon-container py-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-4">All Products</h1>
          {/* Search and Category Filter Bar */}
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
              <Input
                type="text"
                placeholder="Search products..."
                value={filters.searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories?.map((category) => (
                <Button
                  key={category}
                  variant={filters.selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category)}
                  className="capitalize"
                >
                  {category === "all" ? "All Categories" : category}
                </Button>
              ))}
            </div>
          </div>
          {/* Results Summary */}
          <div className="flex items-center justify-between text-sm text-muted">
            <span>
              {filteredProducts.length} of {products?.length || 0} products
            </span>
            {filters.searchTerm && (
              <span>Searching for: "{filters.searchTerm}"</span>
            )}
          </div>
        </div>
        {/* Main Content with Filter Sidebar */}
        <div className="flex gap-6">
          {/* Filter Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <ProductsFilterSidebar
              filters={filters}
              onFiltersChange={handleFiltersChange}
              isOpen={true}
              onToggle={() => {}}
            />
          </div>
          {/* Mobile Filter Sidebar */}
          <div className="lg:hidden">
            <ProductsFilterSidebar
              filters={filters}
              onFiltersChange={handleFiltersChange}
              isOpen={isFilterSidebarOpen}
              onToggle={toggleFilterSidebar}
            />
          </div>
          {/* Products Grid */}
          <div className="flex-1">
            {isLoading ? (
              // Loading skeleton
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {Array.from({ length: 8 }).map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-muted h-48 rounded-md mb-4"></div>
                    <div className="space-y-2">
                      <div className="bg-muted h-4 rounded"></div>
                      <div className="bg-muted h-4 rounded w-3/4"></div>
                      <div className="bg-muted h-6 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              // No results
              <div className="text-center py-12">
                <Search className="h-16 w-16 text-muted mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">No products found</h3>
                <p className="text-muted mb-4">
                  Try adjusting your search terms or filters to find what you're looking for.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setFilters({
                    searchTerm: "",
                    selectedCategory: "all",
                    selectedBrands: [],
                    minRating: 0,
                    priceRange: [0, 1000],
                  })}
                >
                  Clear all filters
                </Button>
              </div>
            ) : (
              // Products grid
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, idx) => (
                  <ZoomIn key={product.id} delay={idx * 0.04} duration={0.25}>
                    <ProductCard product={product} />
                  </ZoomIn>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default Products;