'use client';
import { motion } from 'framer-motion';

export default function GrammaChu({ mood = 'idle' }) {
  const emoji = mood === 'happy' ? '✨' : mood === 'sad' ? '💧' : mood === 'encouraging' ? '💪' : '⚡';
  return (
    <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="relative mx-auto h-28 w-28 rounded-full border-4 border-yellow-200 shadow-xl">
      <img src="https://customer-assets.emergentagent.com/job_ab0c9bb7-6330-4228-ab90-0bbdb769b3d1/artifacts/zsb83uho_WhatsApp%20Image%202026-02-22%20at%2019.48.02.jpeg" alt="GrammaChu" className="h-full w-full rounded-full object-cover" />
      <span className="absolute -right-2 -top-2 text-2xl">{emoji}</span>
    </motion.div>
  );
}
