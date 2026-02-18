'use client';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-[#82fff3]/20 bg-[#0a0a0a]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#82fff3] to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <p className="text-gray-400 text-sm font-inter">
            © {new Date().getFullYear()} GITNESS. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2 font-inter">
            Level Up Your Game
          </p>
        </div>
      </div>
    </footer>
  );
}
