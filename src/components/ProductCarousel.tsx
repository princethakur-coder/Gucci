import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Heart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  slug: string;
  category: string;
}

interface ProductCarouselProps {
  title: string;
  products: Product[];
}

const ProductCarousel = ({ title, products }: ProductCarouselProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h3 className="font-heading text-3xl lg:text-4xl font-light text-charcoal">
          {title}
        </h3>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('left')}
            className="p-3 rounded-full bg-white border border-warm-gray/20 hover:border-charcoal transition-colors shadow-sm"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5 text-charcoal" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scroll('right')}
            className="p-3 rounded-full bg-white border border-warm-gray/20 hover:border-charcoal transition-colors shadow-sm"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5 text-charcoal" />
          </motion.button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex-shrink-0 w-80 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl mb-4 shadow-lg">
              <Link to={`/product/${product.slug}`}>
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                />
              </Link>
              
              {/* Wishlist Button */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-label="Add to wishlist"
              >
                <Heart className="h-4 w-4 text-charcoal" />
              </motion.button>

              {/* Quick Add Button */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => addItem({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                  })}
                  className="w-full bg-white/95 backdrop-blur-sm text-charcoal py-3 rounded-xl font-body font-medium flex items-center justify-center gap-2 shadow-lg hover:bg-white transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  Quick Add
                </motion.button>
              </motion.div>
            </div>
            
            <Link to={`/product/${product.slug}`}>
              <div className="px-2">
                <h4 className="font-body text-lg font-medium text-charcoal mb-2 group-hover:text-oxblood transition-colors">
                  {product.name}
                </h4>
                <p className="font-body text-warm-gray text-lg">
                  {formatPrice(product.price)}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProductCarousel;