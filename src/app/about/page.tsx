'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';

export default function AboutPage() {
  return (
    <>
      <HeroSection
        title="About GITNESS"
        subtitle="Your gateway to the future of gaming"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="prose prose-invert max-w-none"
        >
          <div className="glow-border rounded-lg p-8 bg-[#0a0a0a] mb-8">
            <h2 className="text-3xl font-bold glow-text mb-4 font-orbitron">Our Mission</h2>
            <p className="text-gray-300 text-lg leading-relaxed font-inter mb-4">
              At GITNESS, we believe gaming is more than just entertainment—it's an experience that
              transports you to new worlds, challenges your skills, and connects you with a global
              community of players.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed font-inter mb-4">
              We curate the finest selection of games, from indie gems to AAA blockbusters, ensuring
              every title meets our high standards for quality, innovation, and player satisfaction.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed font-inter">
              Join us on this journey as we continue to level up the gaming experience, one game at
              a time.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <Link
              href="/store"
              className="inline-block glow-button px-8 py-4 rounded-lg font-semibold text-lg font-inter"
            >
              Visit the Store
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
