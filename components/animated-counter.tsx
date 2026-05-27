'use client';
import { motion } from 'framer-motion';
export function AnimatedCounter({ value, label }: { value: string; label: string }) {
  return <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="glass p-6 text-center"><p className="text-3xl font-bold text-bidco-green dark:text-bidco-gold">{value}</p><p>{label}</p></motion.div>;
}
