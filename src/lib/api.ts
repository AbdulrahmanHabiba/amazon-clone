import { Product, Brand, Category } from '@/types';

// Base API configuration
const API_BASE_URL = 'https://fakestoreapi.com';

// Generic API client with error handling
class ApiClient {
  private async request<T>(endpoint: string): Promise<T> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error(`API Error in ${endpoint}:`, error);
      throw new Error(`Failed to fetch data from ${endpoint}`);
    }
  }

  // Products API
  async getProducts(): Promise<Product[]> {
    return this.request<Product[]>('/products');
  }

  async getProduct(id: number): Promise<Product> {
    return this.request<Product>(`/products/${id}`);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return this.request<Product[]>(`/products/category/${category}`);
  }

  async getCategories(): Promise<string[]> {
    return this.request<string[]>('/products/categories');
  }

  // Mock data for brands (since FakeStore API doesn't provide brands)
  async getBrands(): Promise<Brand[]> {
    // Simulating API delay
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return [
      { id: '1', name: 'Apple', productCount: 15 },
      { id: '2', name: 'Samsung', productCount: 12 },
      { id: '3', name: 'Nike', productCount: 8 },
      { id: '4', name: 'Adidas', productCount: 6 },
      { id: '5', name: 'Sony', productCount: 10 },
      { id: '6', name: 'LG', productCount: 7 },
      { id: '7', name: 'Canon', productCount: 5 },
      { id: '8', name: 'Dell', productCount: 9 },
    ];
  }

  // Mock data for categories with images
  async getCategoriesWithImages(): Promise<Category[]> {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return [
      {
        id: 'electronics',
        name: 'Electronics',
        image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
        productCount: 45
      },
      {
        id: 'jewelery',
        name: 'Jewelery',
        image: 'https://img.freepik.com/premium-photo/luxury-expensive-jewelry-design-professional-macro-photography-black-background_950002-45843.jpg',
        productCount: 23
      },
      {
        id: "men's clothing",
        name: "Men's Clothing",
        image: 'https://img.freepik.com/free-photo/still-life-with-classic-shirts-hanger_23-2150828574.jpg?t=st=1761340222~exp=1761343822~hmac=ead5cdabfdb27438b8205363fd1dfe37e9d139f5201bdd4eed9f23b207f5a5bf&w=740',
        productCount: 34
      },
      {
        id: "women's clothing",
        name: "Women's Clothing",
        image: 'https://img.freepik.com/free-photo/still-life-spring-wardrobe-switch_23-2150478966.jpg',
        productCount: 28
      }
    ];
  }
}

// Export singleton instance
export const apiClient = new ApiClient();

// Convenience functions
export const productsApi = {
  getAll: () => apiClient.getProducts(),
  getById: (id: number) => apiClient.getProduct(id),
  getByCategory: (category: string) => apiClient.getProductsByCategory(category),
  getCategories: () => apiClient.getCategories(),
  getCategoriesWithImages: () => apiClient.getCategoriesWithImages(),
  getBrands: () => apiClient.getBrands(),
};
