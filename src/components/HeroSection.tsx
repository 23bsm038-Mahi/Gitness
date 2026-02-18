'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  ctaButtons?: Array<{ label: string; href: string }>;
  splineEmbed?: boolean;
}

export default function HeroSection({
  title,
  subtitle,
  ctaButtons = [],
  splineEmbed = false,
}: HeroSectionProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Spline Background */}
      {splineEmbed && (
        <div className="absolute inset-0 z-0">
          <iframe
            src="https://my.spline.design/gitnesssplinetest-bOcHK00BLNnoZOQWd8g9RY6Q/"
            frameBorder="0"
            width="100%"
            height="100%"
            className="absolute inset-0"
            style={{ pointerEvents: 'none' }}
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/60" />
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 glow-text font-orbitron"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto font-inter"
          >
            {subtitle}
          </motion.p>
        )}

        {ctaButtons.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            {ctaButtons.map((button, index) => (
              <Link
                key={index}
                href={button.href}
                className={`px-8 py-4 rounded-lg font-semibold text-lg smooth-motion ${
                  index === 0
                    ? 'glow-button'
                    : 'glow-border text-[#82fff3] hover:bg-[#82fff3]/10'
                }`}
              >
                {button.label}
              </Link>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
