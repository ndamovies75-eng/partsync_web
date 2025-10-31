'use client';
import { motion } from 'framer-motion';
import { FaGooglePlay, FaArrowRight } from 'react-icons/fa';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen px-6 text-center">
      <motion.img
        src="/logo.png"
        alt="PartSync Logo"
        className="w-32 mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      />

      <motion.h1
        className="text-4xl md:text-5xl font-extrabold mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Smart PC Build Recommendations
      </motion.h1>

      <p className="max-w-2xl text-gray-600 mb-8">
        Discover optimized component combinations with <strong>PartSync</strong>.
        Get real-time compatibility checks and performance insights powered by data.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="#"
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition"
        >
          <FaGooglePlay /> Get the App
        </a>

        <Link
          href="/build/demo"
          className="flex items-center justify-center gap-2 border border-gray-400 px-6 py-3 rounded-full hover:bg-gray-100 transition"
        >
          View Demo Build <FaArrowRight />
        </Link>
      </div>

      <footer className="absolute bottom-6 text-sm text-gray-500">
        © {new Date().getFullYear()} PartSync — Smarter PC Compatibility
      </footer>
    </main>
  );
}
