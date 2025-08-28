import { motion } from 'framer-motion';

export default function HeroSection({ title, subtitle }: { title: string, subtitle: string }) {
  return (
    <section className="relative overflow-hidden py-20 md:py-28 text-center">
      <motion.div 
        className="container px-4 md:px-6 relative z-10"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-white">
          {title}
        </h1>
        <p className="text-2xl md:text-3xl max-w-[800px] mx-auto leading-relaxed text-white">
          {subtitle}
        </p>
      </motion.div>
    </section>
  );
} 