import { useQuery } from '@tanstack/react-query';
import { productsApi } from '@/lib/api';
import { Product, Brand, Category } from '@/types';

// Custom hook for fetching all products
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: productsApi.getAll,
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Custom hook for fetching a single product
export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => productsApi.getById(id),
    enabled: !!id, // Only fetch when id is provided
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

// Custom hook for fetching products by category
export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: () => productsApi.getByCategory(category),
    enabled: !!category && category !== 'all',
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

// Custom hook for fetching categories
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: productsApi.getCategories,
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 20 * 60 * 1000, // 20 minutes
  });
};

// Custom hook for fetching categories with images
export const useCategoriesWithImages = () => {
  return useQuery({
    queryKey: ['categories', 'with-images'],
    queryFn: productsApi.getCategoriesWithImages,
    staleTime: 10 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });
};

// Custom hook for fetching brands
export const useBrands = () => {
  return useQuery({
    queryKey: ['brands'],
    queryFn: productsApi.getBrands,
    staleTime: 10 * 60 * 1000,
    gcTime: 20 * 60 * 1000,
  });
};

// Utility hook for filtered products
export const useFilteredProducts = (
  products: Product[] | undefined,
  searchTerm: string,
  selectedCategory: string,
  selectedBrands: string[],
  minRating: number
) => {
  if (!products) return [];

  return products.filter(product => {
    // Search term filter
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Category filter
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    
    // Brand filter (simplified - you might want to add brand field to products)
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes('all');
    
    // Rating filter
    const matchesRating = product.rating.rate >= minRating;
    
    return matchesSearch && matchesCategory && matchesBrand && matchesRating;
  });
};
