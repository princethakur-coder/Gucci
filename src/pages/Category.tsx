import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, Grid3X3, List, SlidersHorizontal } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

interface CategoryProps {
  category: string;
}

const Category = ({ category }: CategoryProps) => {
  const { data: products = [], isLoading } = useProducts(category);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('newest');
  const [filters, setFilters] = useState({
    priceRange: 'all',
    size: 'all',
    color: 'all',
  });

  const getCategoryTitle = (cat: string) => {
    const titles: Record<string, string> = {
      women: "Women's Collection",
      men: "Men's Collection",
      bags: 'Bags & Accessories',
      shoes: 'Footwear',
      accessories: 'Accessories',
      gifts: 'Gifts & Special Items',
    };
    return titles[cat] || 'Collection';
  };

  const getCategoryDescription = (cat: string) => {
    const descriptions: Record<string, string> = {
      women: 'Discover sophisticated pieces crafted for the modern woman',
      men: 'Timeless menswear designed with impeccable attention to detail',
      bags: 'Handcrafted leather goods and luxury accessories',
      shoes: 'Premium footwear combining comfort with elegant design',
      accessories: 'Refined accessories to complete your look',
      gifts: 'Thoughtfully curated pieces perfect for gifting',
    };
    return descriptions[cat] || 'Explore our curated collection';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <LoadingSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Category Header */}
      <section className="bg-ivory py-20">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl lg:text-6xl font-light text-charcoal mb-6">
              {getCategoryTitle(category)}
            </h1>
            <p className="font-body text-xl text-warm-gray max-w-2xl mx-auto">
              {getCategoryDescription(category)}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and Controls */}
      <section className="border-b border-warm-gray/20 bg-white sticky top-20 z-40">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div className="flex items-center gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 border border-warm-gray/30 rounded-xl hover:border-charcoal transition-colors font-body"
              >
                <Filter className="h-4 w-4" />
                Filters
              </motion.button>
              
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-warm-gray/30 rounded-xl focus:outline-none focus:border-charcoal font-body"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="popular">Most Popular</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-charcoal text-ivory' 
                    : 'text-charcoal hover:bg-warm-gray/10'
                }`}
                aria-label="Grid view"
              >
                <Grid3X3 className="h-4 w-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-charcoal text-ivory' 
                    : 'text-charcoal hover:bg-warm-gray/10'
                }`}
                aria-label="List view"
              >
                <List className="h-4 w-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="max-w-site mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`grid gap-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProductCard product={product} viewMode={viewMode} />
              </motion.div>
            ))}
          </motion.div>

          {products.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <h3 className="font-heading text-2xl text-charcoal mb-4">
                No products found
              </h3>
              <p className="font-body text-warm-gray">
                Try adjusting your filters or browse other categories.
              </p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Category;