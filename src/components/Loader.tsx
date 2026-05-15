'use client';

import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black">
      <div className="relative">
        <div className="h-24 w-24 rounded-full border-2 border-cyan-500/20" />
        <div className="absolute inset-0 animate-ping rounded-full border border-cyan-400/30" />
        <div className="absolute inset-4 animate-pulse rounded-full bg-cyan-500/10" />
      </div>

      <div className="mt-8">
        <p className="font-mono text-sm text-cyan-400 tracking-widest">SYSTEM BOOT</p>
        <div className="mt-2 flex gap-1">
          <span className="h-1 w-2 animate-bounce rounded bg-cyan-400" style={{ animationDelay: '0ms' }} />
          <span className="h-1 w-2 animate-bounce rounded bg-cyan-400" style={{ animationDelay: '150ms' }} />
          <span className="h-1 w-2 animate-bounce rounded bg-cyan-400" style={{ animationDelay: '300ms' }} />
        </div>
      </div>

      <motion.div
        className="mt-12 h-px w-48 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 1 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}