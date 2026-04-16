import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
  
export const products = [
  { id: "heritage-leather-bag", name: "Heritage Leather Bag", price: 2450, priceFormatted: "$2,450", category: "Accessories", image: product1, description: "Handcrafted from full-grain Italian leather, the Heritage bag is a testament to old-world artistry.", details: ["Full-grain Italian vegetable-tanned leather", "Hand-stitched with waxed linen thread", "Brass hardware with antique finish", "Interior suede lining", "Dimensions: 38 × 28 × 14 cm"], sizes: ["Small", "Medium", "Large"] },
  { id: "chronograph-gold", name: "Chronograph Gold", price: 4800, priceFormatted: "$4,800", category: "Watches", image: product2, description: "A masterwork of horological precision, this 18k gold chronograph houses a Swiss-made automatic movement.", details: ["18k yellow gold case, 41 mm", "Swiss automatic movement", "Sapphire crystal", "Alligator leather strap", "Water resistant to 50 m"], sizes: ["One Size"] },
  { id: "cashmere-wrap", name: "Cashmere Wrap", price: 890, priceFormatted: "$890", category: "Scarves", image: product3, description: "Woven from the finest Mongolian cashmere with cloud-like softness and effortless drape.", details: ["100% Grade-A Mongolian cashmere", "Hand-finished in Scotland", "Dimensions: 200 × 70 cm", "Naturally temperature-regulating", "Dry clean recommended"], sizes: ["One Size"] },
  { id: "aviator-frames", name: "Aviator Frames", price: 520, priceFormatted: "$520", category: "Eyewear", image: product4, description: "Precision-crafted titanium aviators with Carl Zeiss polarised lenses.", details: ["Japanese titanium frame", "Carl Zeiss polarised lenses", "UV400 protection", "Weight: 22 g", "Includes leather hard case"], sizes: ["52 mm", "55 mm", "58 mm"] },
  { id: "milano-boots", name: "Milano Boots", price: 1350, priceFormatted: "$1,350", category: "Footwear", image: product5, description: "Blake-stitched in a Milanese atelier, these boots marry rugged durability with refined elegance.", details: ["Hand-burnished calfskin leather", "Blake-stitched construction", "Leather sole with rubber heel", "Calf-leather lining", "Made in Milan, Italy"], sizes: ["39", "40", "41", "42", "43", "44", "45"] },
  { id: "silk-cravat", name: "Silk Cravat", price: 280, priceFormatted: "$280", category: "Accessories", image: product6, description: "Printed on heavyweight Como silk and hand-rolled by Italian seamstresses.", details: ["100% twill silk, 16 momme", "Hand-rolled edges", "Printed in Como, Italy", "Dimensions: 150 × 8 cm", "Dry clean only"], sizes: ["One Size"] },
];
  
export function getProductById(id) {
  return products.find((p) => p.id === id);
}
