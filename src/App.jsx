import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import ProductGrid from "./components/ProductGrid";
import FeatureBanner from "./components/FeatureBanner";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ProductDetail from "./pages/ProductDetail";

function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductGrid />
      <FeatureBanner />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <div className="min-h-screen bg-background">
          <Navbar />
          <CartDrawer />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
          </Routes>
        </div>
      </CartProvider>
    </BrowserRouter>
  );
}
