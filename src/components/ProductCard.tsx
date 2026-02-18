'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { useAuth } from '@insforge/nextjs';
import { useRouter } from 'next/navigation';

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

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = async () => {
    if (!isSignedIn) {
      router.push('/store?login=true');
      return;
    }

    setIsAdding(true);
    try {
      const response = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      });

      if (response.ok) {
        // Show success feedback
        setIsAdding(false);
      } else {
        throw new Error('Failed to add to cart');
      }
    } catch (error) {
      console.error('Error adding to cart:', error);
      setIsAdding(false);
    }
  };

  const finalPrice = product.is_on_deal && product.discount_percent
    ? product.price * (1 - product.discount_percent / 100)
    : product.price;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="relative group glow-border rounded-lg overflow-hidden bg-[#0a0a0a] p-4 smooth-motion"
    >
      {/* Discount Badge */}
      {product.is_on_deal && product.discount_percent && (
        <div className="absolute top-4 right-4 z-10 bg-gradient-to-r from-[#ff7f50] to-[#ff69b4] text-white px-3 py-1 rounded-full text-sm font-bold font-orbitron">
          -{product.discount_percent}%
        </div>
      )}

      {/* Product Image */}
      <div className="relative h-64 mb-4 rounded-lg overflow-hidden bg-gradient-to-br from-[#82fff3]/10 to-[#fcc474]/10">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-500">
            <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-white font-orbitron">{product.name}</h3>
        {product.description && (
          <p className="text-sm text-gray-400 line-clamp-2 font-inter">{product.description}</p>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-bold glow-text font-orbitron">
              ${finalPrice.toFixed(2)}
            </span>
            {product.is_on_deal && product.discount_percent && (
              <span className="text-sm text-gray-500 line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          <span className="text-xs text-gray-500 uppercase font-inter">{product.category}</span>
        </div>

        {/* Add to Cart Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleAddToCart}
          disabled={isAdding}
          className="w-full mt-4 glow-button py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed font-inter"
        >
          {isAdding ? 'Adding...' : 'Add to Cart'}
        </motion.button>
      </div>
    </motion.div>
  );
}
