import { motion } from "framer-motion";
import { ShoppingBag, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { products } from "../data/products";

const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.12 } } };
const itemVariants = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } } };

export default function ProductGrid() {
  return (
    <section className="py-20 lg:py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-center mb-16">
          <p className="text-xs tracking-[0.4em] uppercase text-gold-muted mb-4">Curated Selection</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">Featured Pieces</h2>
        </motion.div>
        <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants} className="group cursor-pointer">
              <Link to={`/product/${product.id}`}>
                <div className="relative overflow-hidden rounded-lg bg-surface aspect-[4/5]">
                  <img src={product.image} alt={product.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                    <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                      <ShoppingBag size={18} />
                    </motion.span>
                    <motion.span whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="w-12 h-12 rounded-full border border-foreground/30 flex items-center justify-center text-foreground">
                      <Heart size={18} />
                    </motion.span>
                  </div>
                  <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase bg-background/70 backdrop-blur-sm text-foreground px-3 py-1 rounded-full">{product.category}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-medium text-foreground">{product.name}</h3>
                    <p className="text-xs text-muted-foreground mt-1">{product.category}</p>
                  </div>
                  <span className="text-sm font-semibold text-primary">{product.priceFormatted}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
