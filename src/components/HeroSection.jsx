import { motion } from "framer-motion";
import Button from "./Button";
import ParticleBackground from "./ParticleBackground";
   
export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ParticleBackground />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_oklch(0.78_0.12_75_/_0.06)_0%,_transparent_70%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="text-xs tracking-[0.4em] uppercase text-gold-muted mb-6">
          Spring / Summer 2026
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }} className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight">
          <span className="text-gradient-gold">Timeless</span>
          <br />
          <span className="text-foreground">Elegance</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.9 }} className="mt-6 text-muted-foreground text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
          Discover curated pieces crafted from the finest materials — where luxury meets intention.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.2 }} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="gold" size="xl">Explore Collection</Button>
          <Button variant="gold-outline" size="xl">View Lookbook</Button>
        </motion.div>
      </div>
    </section>
  );
}
