'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth, SignInButton, SignUpButton, UserButton } from '@insforge/nextjs';
import CartModal from './CartModal';

export default function Header() {
  const pathname = usePathname();
  const { isSignedIn, isLoaded } = useAuth();
  const [cartOpen, setCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isSignedIn) {
      fetch('/api/cart')
        .then(res => res.json())
        .then(data => {
          if (data.data) {
            const total = data.data.reduce((sum: number, item: any) => sum + item.quantity, 0);
            setCartCount(total);
          }
        })
        .catch(() => {});
    }
  }, [isSignedIn]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/store', label: 'Store' },
    { href: '/deals', label: 'Deals' },
    { href: '/about', label: 'About' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-[#82fff3]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-2xl font-bold glow-text font-orbitron"
              >
                GITNESS
              </motion.div>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? 'text-[#82fff3]'
                      : 'text-gray-300 hover:text-[#82fff3]'
                  }`}
                >
                  {link.label}
                  {pathname === link.href && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#82fff3] to-[#fcc474]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-gray-300 hover:text-[#82fff3] transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Auth & Cart */}
            <div className="flex items-center space-x-4">
              {isLoaded && (
                <>
                  {isSignedIn ? (
                    <>
                      <button
                        onClick={() => setCartOpen(true)}
                        className="relative p-2 text-gray-300 hover:text-[#82fff3] transition-colors"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                          />
                        </svg>
                        {cartCount > 0 && (
                          <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#ff7f50] to-[#ff69b4] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {cartCount}
                          </span>
                        )}
                      </button>
                      <UserButton />
                    </>
                  ) : (
                    <div className="flex items-center space-x-3">
                      <SignInButton>
                        <button className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-[#82fff3] transition-colors">
                          Sign In
                        </button>
                      </SignInButton>
                      <SignUpButton>
                        <button className="px-6 py-2 text-sm font-medium glow-button rounded-lg">
                          Sign Up
                        </button>
                      </SignUpButton>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed top-20 left-0 right-0 z-40 md:hidden bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#82fff3]/20"
        >
          <nav className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  pathname === link.href
                    ? 'text-[#82fff3] bg-[#82fff3]/10'
                    : 'text-gray-300 hover:text-[#82fff3] hover:bg-[#82fff3]/5'
                }`}
              >
                {link.label}
              </Link>
            ))}
            {isLoaded && !isSignedIn && (
              <div className="pt-4 border-t border-[#82fff3]/20 space-y-3">
                <SignInButton>
                  <button className="w-full px-4 py-3 text-base font-medium text-gray-300 hover:text-[#82fff3] transition-colors text-left">
                    Sign In
                  </button>
                </SignInButton>
                <SignUpButton>
                  <button className="w-full px-4 py-3 text-base font-medium glow-button rounded-lg">
                    Sign Up
                  </button>
                </SignUpButton>
              </div>
            )}
          </nav>
        </motion.div>
      )}

      <CartModal isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
