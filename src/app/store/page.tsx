'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { useAuth } from '@insforge/nextjs';

interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string;
  category: string;
  is_on_deal?: boolean;
  discount_percent?: number;
}

export default function StorePage() {
  const searchParams = useSearchParams();
  const { isLoaded } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);

  useEffect(() => {
    if (searchParams.get('login') === 'true') {
      setShowLoginPrompt(true);
    }
    if (searchParams.get('success') === 'true') {
      // Show success message
      setTimeout(() => {
        window.history.replaceState({}, '', '/store');
      }, 3000);
    }
  }, [searchParams]);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      if (data.data) {
        setProducts(data.data);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-400">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-6xl font-bold glow-text mb-4 font-orbitron">
            Game Store
          </h1>
          <p className="text-xl text-gray-300 font-inter">
            Explore our collection of premium games
          </p>
        </motion.div>

        {showLoginPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 bg-gradient-to-r from-[#82fff3]/10 to-[#fcc474]/10 glow-border rounded-lg"
          >
            <p className="text-center text-gray-300">
              Please sign in to add items to your cart.
            </p>
          </motion.div>
        )}

        {searchParams.get('success') === 'true' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 p-4 bg-gradient-to-r from-[#82fff3]/10 to-[#fcc474]/10 glow-border rounded-lg"
          >
            <p className="text-center text-[#82fff3] font-semibold">
              Order placed successfully! 🎮
            </p>
          </motion.div>
        )}

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-400">Loading products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400">No products available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
