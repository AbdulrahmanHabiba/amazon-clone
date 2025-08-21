// Product related types
export interface Product {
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

// Cart related types
export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
  category: string;
}

// Filter types
export interface ProductFilters {
  searchTerm: string;
  selectedCategory: string;
  selectedBrands: string[];
  minRating: number;
  priceRange: [number, number];
}

// API response types
export interface ApiResponse<T> {
  data: T;
  error?: string;
  loading: boolean;
}

// Navigation types
export interface NavLink {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// Hero section types
export interface HeroSlide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

// Category types
export interface Category {
  id: string;
  name: string;
  image: string;
  productCount: number;
}

// Brand types
export interface Brand {
  id: string;
  name: string;
  productCount: number;
}
