import { useQuery } from '@tanstack/react-query';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  image: string;
  category: string;
  description?: string;
}

// Mock product data
const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Cashmere Overcoat',
    slug: 'cashmere-overcoat',
    price: 2850,
    image: 'https://images.pexels.com/photos/1043474/pexels-photo-1043474.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'women',
    description: 'A luxurious cashmere overcoat crafted from the finest materials.',
  },
  {
    id: 2,
    name: 'Silk Evening Dress',
    slug: 'silk-evening-dress',
    price: 1950,
    image: 'https://images.pexels.com/photos/1402787/pexels-photo-1402787.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'women',
    description: 'An elegant silk evening dress perfect for special occasions.',
  },
  {
    id: 3,
    name: 'Leather Portfolio',
    slug: 'leather-portfolio',
    price: 850,
    image: 'https://images.pexels.com/photos/2422915/pexels-photo-2422915.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
    description: 'Handcrafted leather portfolio for the modern professional.',
  },
  {
    id: 4,
    name: 'Wool Blazer',
    slug: 'wool-blazer',
    price: 1650,
    image: 'https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'men',
    description: 'Tailored wool blazer with impeccable fit and finish.',
  },
  {
    id: 5,
    name: 'Italian Leather Handbag',
    slug: 'italian-leather-handbag',
    price: 1275,
    image: 'https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'bags',
    description: 'Exquisite Italian leather handbag with timeless design.',
  },
  {
    id: 6,
    name: 'Oxford Dress Shoes',
    slug: 'oxford-dress-shoes',
    price: 995,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'shoes',
    description: 'Classic Oxford dress shoes in premium leather.',
  },
  {
    id: 7,
    name: 'Cashmere Scarf',
    slug: 'cashmere-scarf',
    price: 485,
    image: 'https://images.pexels.com/photos/1192609/pexels-photo-1192609.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'accessories',
    description: 'Luxuriously soft cashmere scarf in classic patterns.',
  },
  {
    id: 8,
    name: 'Silk Blouse',
    slug: 'silk-blouse',
    price: 745,
    image: 'https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'women',
    description: 'Elegant silk blouse with refined details.',
  },
];

export const useProducts = (category?: string) => {
  return useQuery({
    queryKey: ['products', category],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      if (category) {
        return mockProducts.filter(product => product.category === category);
      }
      return mockProducts;
    },
  });
};

export const useProduct = (slug: string) => {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: async () => {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const product = mockProducts.find(p => p.slug === slug);
      if (!product) {
        throw new Error('Product not found');
      }
      return product;
    },
  });
};