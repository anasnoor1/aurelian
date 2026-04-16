import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingBag, Heart, Check, Star } from "lucide-react";
import { getProductById, products } from "../data/products";
import { useCart } from "../context/CartContext";
import Button from "../components/Button";
  
export default function ProductDetail() {
  const { productId } = useParams();
  const product = getProductById(productId);
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);
   
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background pt-20">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-foreground mb-4">
            Product Not Found
          </h1>
          <Link
            to="/"
            className="text-primary text-sm tracking-[0.2em] uppercase hover:underline"
          >
            ← Back to Shop
          </Link>
        </div>
      </div>
    );
  }
  
  const handleAddToCart = () => {
    const size = selectedSize || product.sizes[0];
    addItem(product, size);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background pt-20 lg:pt-24">
      {/* Back link */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-muted-foreground text-xs tracking-[0.15em] uppercase hover:text-foreground transition-colors"
        >
          <ArrowLeft size={14} />
          Back to Collection
        </Link>
      </div>

      {/* Product section */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface border border-gold-subtle">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <p className="text-[10px] tracking-[0.4em] uppercase text-gold-muted mb-3">
              {product.category}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < 4 ? "text-primary fill-primary" : "text-muted-foreground"}
                />
              ))}
              <span className="text-xs text-muted-foreground ml-2">(24 reviews)</span>
            </div>

            <p className="text-2xl font-bold text-primary font-display mt-6">
              {product.priceFormatted}
            </p>

            <p className="text-sm text-muted-foreground leading-relaxed mt-6">
              {product.description}
            </p>

            {/* Size selector */}
            <div className="mt-8">
              <p className="text-xs tracking-[0.2em] uppercase text-foreground font-semibold mb-3">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`h-10 px-5 rounded-md border text-xs tracking-wider uppercase transition-all duration-300 ${
                      (selectedSize || product.sizes[0]) === size
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-gold-subtle text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to cart */}
            <div className="flex gap-3 mt-10">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className={`flex-1 h-14 rounded-md tracking-[0.2em] uppercase text-xs font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  added
                    ? "bg-green-600 text-white"
                    : "bg-primary text-primary-foreground hover:shadow-[0_0_30px_rgba(200,170,100,0.3)] hover:scale-[1.02]"
                }`}
              >
                {added ? (
                  <>
                    <Check size={16} /> Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={16} /> Add to Bag
                  </>
                )}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="w-14 h-14 rounded-md border border-gold-subtle flex items-center justify-center text-muted-foreground hover:text-red-400 hover:border-red-400/30 transition-colors"
              >
                <Heart size={20} />
              </motion.button>
            </div>

            {/* Details */}
            <div className="mt-10 border-t border-gold-subtle pt-8">
              <p className="text-xs tracking-[0.2em] uppercase text-foreground font-semibold mb-4">
                Details
              </p>
              <ul className="space-y-2">
                {product.details.map((d, i) => (
                  <li
                    key={i}
                    className="text-sm text-muted-foreground flex items-start gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <div className="mt-24">
          <h2 className="font-display text-2xl font-bold text-foreground mb-8 text-center">
            You May Also Like
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.id} to={`/product/${p.id}`}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[4/5] rounded-lg overflow-hidden bg-surface">
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <h3 className="text-sm font-medium text-foreground">{p.name}</h3>
                    <span className="text-sm font-semibold text-primary">
                      {p.priceFormatted}
                    </span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
