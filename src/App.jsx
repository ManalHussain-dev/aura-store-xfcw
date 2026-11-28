import { useState, useEffect, useMemo } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Filters } from "./components/Filters";
import { ProductCard } from "./components/ProductCard";
import { CartDrawer } from "./components/CartDrawer";
import { WishlistDrawer } from "./components/WishlistDrawer";
import { ProductModal } from "./components/ProductModal";
import { CheckoutModal } from "./components/CheckoutModal";
import { Toast } from "./components/Toast";
import { Footer } from "./components/Footer";
import { products, currencies } from "./data/products";

export function App() {
  // Local storage state initialization
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem("aura_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem("aura_wishlist");
      return saved ? JSON.parse(saved) : ["aura-horizon"];
    } catch {
      return ["aura-horizon"];
    }
  });

  const [currency, setCurrency] = useState("USD");
  const [appliedPromo, setAppliedPromo] = useState(null);

  // Modals & Drawers state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  // Filters state
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Save cart & wishlist to localStorage
  useEffect(() => {
    localStorage.setItem("aura_cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("aura_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Currency helpers
  const currencySymbol = currencies[currency]?.symbol || "$";
  const convertPrice = (usdPrice) => {
    const rate = currencies[currency]?.rate || 1.0;
    return (usdPrice * rate).toFixed(2);
  };

  // Cart operations
  const handleAddToCart = (product, color, quantity = 1) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.color.name === color.name
      );
      if (existingIndex > -1) {
        const next = [...prev];
        next[existingIndex].quantity += quantity;
        return next;
      }
      return [...prev, { product, color, quantity }];
    });
    setToastMessage(`Added ${quantity}x ${product.name} (${color.name}) to cart!`);
  };

  const handleUpdateQuantity = (productId, colorName, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(productId, colorName);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.color.name === colorName
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  const handleRemoveItem = (productId, colorName) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.color.name === colorName)
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
    setAppliedPromo(null);
  };

  // Wishlist operations
  const handleToggleWishlist = (productId) => {
    setWishlist((prev) => {
      const isAlready = prev.includes(productId);
      const next = isAlready ? prev.filter((id) => id !== productId) : [...prev, productId];
      setToastMessage(isAlready ? "Removed from wishlist" : "Saved to your studio wishlist!");
      return next;
    });
  };

  // Filter & sort logic
  const categories = useMemo(() => {
    const set = new Set(products.map((p) => p.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
        const matchesStock = inStockOnly ? p.inStock : true;
        const matchesSearch =
          searchQuery === "" ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesStock && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        if (sortBy === "rating") return b.rating - a.rating;
        return 0; // featured
      });
  }, [selectedCategory, inStockOnly, searchQuery, sortBy]);

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#09090d] text-[#f4f4f7] flex flex-col">
      {/* Navbar */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        currency={currency}
        setCurrency={setCurrency}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero Showcase */}
      <Hero
        onExplore={() => {
          document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
        }}
        onSelectProduct={(p) => setQuickViewProduct(p)}
        flagshipProduct={products[0]}
        currencySymbol={currencySymbol}
        convertPrice={convertPrice}
      />

      {/* Main Catalog View */}
      <main id="catalog" className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <Filters
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
          inStockOnly={inStockOnly}
          setInStockOnly={setInStockOnly}
          currencySymbol={currencySymbol}
          convertPrice={convertPrice}
          totalResults={filteredProducts.length}
          onResetFilters={() => {
            setSelectedCategory("All");
            setSortBy("featured");
            setInStockOnly(false);
            setSearchQuery("");
          }}
        />

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center space-y-2">
            <p className="text-base font-bold text-zinc-300">No acoustic instruments match your filter</p>
            <p className="text-xs text-zinc-500">Try selecting another category or clearing your search query.</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={handleAddToCart}
                onOpenQuickView={(prod) => setQuickViewProduct(prod)}
                isWishlisted={wishlist.includes(p.id)}
                onToggleWishlist={handleToggleWishlist}
                currencySymbol={currencySymbol}
                convertPrice={convertPrice}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        appliedPromo={appliedPromo}
        onApplyPromo={(p) => {
          setAppliedPromo(p);
          setToastMessage(`Promo code applied: ${p.label}!`);
        }}
        onRemovePromo={() => {
          setAppliedPromo(null);
          setToastMessage("Promo code removed");
        }}
        onOpenCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        currencySymbol={currencySymbol}
        convertPrice={convertPrice}
      />

      {/* Wishlist Drawer */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlistIds={wishlist}
        products={products}
        onRemoveFromWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        currencySymbol={currencySymbol}
        convertPrice={convertPrice}
      />

      {/* Product Quick View Modal */}
      <ProductModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        currencySymbol={currencySymbol}
        convertPrice={convertPrice}
      />

      {/* Stripe Checkout Simulation Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cart}
        appliedPromo={appliedPromo}
        onClearCart={handleClearCart}
        currencySymbol={currencySymbol}
        convertPrice={convertPrice}
      />

      {/* Notification Toast */}
      <Toast message={toastMessage} onClose={() => setToastMessage("")} />
    </div>
  );
}

export default App;
