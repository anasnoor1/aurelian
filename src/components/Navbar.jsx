import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toggleCart, totalItems } = useCart();
  const links = ["New Arrivals", "Collections", "Men", "Women", "Sale"];
   
  return ( 
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 bg-glass border-b border-gold-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-foreground">
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <Link to="/" className="font-display text-xl lg:text-2xl tracking-[0.15em] text-gradient-gold font-bold">
            AURELIAN
          </Link>
          <div className="hidden lg:flex items-center gap-8">
            {links.map((link) => (
              <a key={link} href="#" className="text-muted-foreground text-xs tracking-[0.2em] uppercase hover:text-foreground transition-colors duration-300">
                {link}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <Search size={18} className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer hidden sm:block" />
            <User size={18} className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer hidden sm:block" />
            <button onClick={toggleCart} className="relative cursor-pointer">
              <ShoppingBag size={18} className="text-muted-foreground hover:text-foreground transition-colors" />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary text-primary-foreground text-[9px] font-bold rounded-full flex items-center justify-center"
                >
                  {totalItems}
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </div>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-gold-subtle bg-glass"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {links.map((link) => (
                <a key={link} href="#" className="text-muted-foreground text-sm tracking-[0.15em] uppercase hover:text-foreground transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
