'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useAuth } from '@insforge/nextjs';
import { useRouter } from 'next/navigation';

interface CartItem {
  id: string;
  quantity: number;
  products: {
    id: string;
    name: string;
    price: number;
    image?: string;
    is_on_deal?: boolean;
    discount_percent?: number;
  };
}

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const { isSignedIn } = useAuth();
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => {
    if (isOpen && isSignedIn) {
      fetchCart();
    }
  }, [isOpen, isSignedIn]);

  const fetchCart = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/cart');
      const data = await response.json();
      if (data.data) {
        setCartItems(data.data);
      }
    } catch (error) {
      console.error('Error fetching cart:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeItem = async (itemId: string) => {
    try {
      const response = await fetch(`/api/cart?itemId=${itemId}`, {
        method: 'DELETE',
      });
      if (response.ok) {
        fetchCart();
      }
    } catch (error) {
      console.error('Error removing item:', error);
    }
  };

  const handleCheckout = async () => {
    setCheckingOut(true);
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
      });
      if (response.ok) {
        onClose();
        router.push('/store?success=true');
      }
    } catch (error) {
      console.error('Error checking out:', error);
    } finally {
      setCheckingOut(false);
    }
  };

  const totalAmount = cartItems.reduce((sum, item) => {
    const product = item.products;
    const price = parseFloat(product.price.toString());
    const discount = product.is_on_deal && product.discount_percent
      ? (price * product.discount_percent) / 100
      : 0;
    return sum + (price - discount) * item.quantity;
  }, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[#0a0a0a] border-l border-[#82fff3]/20 z-50 overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold glow-text font-orbitron">Shopping Cart</h2>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-[#82fff3] transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {!isSignedIn ? (
                <div className="text-center py-12">
                  <p className="text-gray-400 mb-4">Please sign in to view your cart</p>
                  <button
                    onClick={() => {
                      onClose();
                      router.push('/store?login=true');
                    }}
                    className="glow-button px-6 py-3 rounded-lg font-semibold"
                  >
                    Sign In
                  </button>
                </div>
              ) : loading ? (
                <div className="text-center py-12">
                  <p className="text-gray-400">Loading cart...</p>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-400">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cartItems.map((item) => {
                      const product = item.products;
                      const price = parseFloat(product.price.toString());
                      const discount = product.is_on_deal && product.discount_percent
                        ? (price * product.discount_percent) / 100
                        : 0;
                      const itemTotal = (price - discount) * item.quantity;

                      return (
                        <div
                          key={item.id}
                          className="glow-border rounded-lg p-4 bg-[#0a0a0a]"
                        >
                          <div className="flex gap-4">
                            {product.image && (
                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-20 h-20 object-cover rounded"
                              />
                            )}
                            <div className="flex-1">
                              <h3 className="font-semibold text-white mb-1">{product.name}</h3>
                              <p className="text-sm text-gray-400">
                                ${(price - discount).toFixed(2)} × {item.quantity}
                              </p>
                              <p className="text-lg font-bold glow-text mt-2">
                                ${itemTotal.toFixed(2)}
                              </p>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              className="text-gray-400 hover:text-red-400 transition-colors"
                            >
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="border-t border-[#82fff3]/20 pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xl font-semibold text-white">Total:</span>
                      <span className="text-2xl font-bold glow-text font-orbitron">
                        ${totalAmount.toFixed(2)}
                      </span>
                    </div>
                    <button
                      onClick={handleCheckout}
                      disabled={checkingOut}
                      className="w-full glow-button py-4 rounded-lg font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {checkingOut ? 'Processing...' : 'Checkout'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
