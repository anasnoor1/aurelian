import { motion } from "framer-motion";
import Button from "./Button";

export default function FeatureBanner() {
  return (
    <section className="py-20 lg:py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_oklch(0.78_0.12_75_/_0.04)_0%,_transparent_60%)]" />
      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
            <p className="text-xs tracking-[0.4em] uppercase text-gold-muted mb-4">Craftsmanship</p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              Made to Last <br />
              <span className="text-gradient-gold">Generations</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-sm leading-relaxed max-w-md">
              Every piece in our collection undergoes 47 quality checks. We source only the finest materials —
              Italian leather, Japanese selvedge denim, Mongolian cashmere — because true luxury never compromises.
            </p>
            <div className="mt-8 flex gap-8">
              {[{ label: "Artisans", value: "120+" }, { label: "Countries", value: "45" }, { label: "Years", value: "39" }].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-primary font-display">{stat.value}</div>
                  <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
            <Button variant="gold" size="lg" className="mt-10">Our Story</Button>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }} className="relative">
            <div className="aspect-[3/4] rounded-lg overflow-hidden bg-surface border border-gold-subtle">
              <div className="w-full h-full bg-[linear-gradient(135deg,_oklch(0.15_0.02_60),_oklch(0.1_0.01_60))] flex items-center justify-center">
                <div className="text-center px-8">
                  <div className="w-20 h-20 mx-auto rounded-full border border-gold-subtle flex items-center justify-center mb-6">
                    <span className="font-display text-2xl text-gradient-gold">A</span>
                  </div>
                  <p className="text-xs tracking-[0.3em] uppercase text-gold-muted">Est. 1987</p>
                  <p className="font-display text-lg text-foreground mt-2">Handcrafted in Milan</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
