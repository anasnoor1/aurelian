import { motion } from "framer-motion";

export default function Footer() {
  const columns = [
    { title: "Shop", links: ["New Arrivals", "Best Sellers", "Collections", "Sale"] },
    { title: "Help", links: ["Shipping", "Returns", "Size Guide", "Contact"] },
    { title: "About", links: ["Our Story", "Sustainability", "Careers", "Press"] },
  ];
  
  return (
    <footer className="border-t border-gold-subtle bg-surface">
      <div className="max-w-7xl mx-auto px-4 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="col-span-2 md:col-span-1">
            <div className="font-display text-xl tracking-[0.15em] text-gradient-gold font-bold mb-4">AURELIAN</div>
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">Crafting timeless luxury pieces since 1987. Each item tells a story of uncompromising quality.</p>
          </motion.div>
          {columns.map((col, i) => (
            <motion.div key={col.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-foreground font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-colors duration-300">{link}</a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-gold-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted-foreground tracking-wider">© 2026 AURELIAN. All rights reserved.</p>
          <div className="flex gap-6">
            {["Instagram", "Pinterest", "Twitter"].map((s) => (
              <a key={s} href="#" className="text-[10px] text-muted-foreground hover:text-primary tracking-wider transition-colors">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
