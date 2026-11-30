import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchX, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import FoodCard from './components/FoodCard';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';
import { CATEGORIES, MENU_ITEMS } from './data/menuData';
import { useLocalStorage } from './hooks/useLocalStorage';
import { formatINR } from './utils/formatCurrency';

export default function App() {
  const [cart, setCart] = useLocalStorage('saffron_ember_cart_v1', []);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Category item counts
  const categoryCounts = useMemo(() => {
    const counts = { All: MENU_ITEMS.length };
    for (const item of MENU_ITEMS) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, []);

  // Filtered menu items
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !query || item.name.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Cart derived metrics
  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const cartQuantityMap = useMemo(() => {
    const map = {};
    for (const item of cart) {
      map[item.id] = item.quantity;
    }
    return map;
  }, [cart]);

  // Cart handlers
  const handleAddToCart = (foodItem) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === foodItem.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === foodItem.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          id: foodItem.id,
          name: foodItem.name,
          price: foodItem.price,
          image: foodItem.image,
          category: foodItem.category,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id, nextQty) => {
    const clampedQty = Math.max(1, nextQty);
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: clampedQty } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleQuickCategory = (category) => {
    setActiveCategory(category);
    scrollToSection('menu');
  };

  const handleResetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#FFF9F2] text-[#1F1814]">
      <Navbar
        totalItems={totalItems}
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={scrollToSection}
      />

      <main>
        <Hero
          onExploreMenu={() => scrollToSection('menu')}
          onQuickCategory={handleQuickCategory}
        />

        {/* Menu Section */}
        <section
          id="menu"
          className="mx-auto max-w-7xl scroll-mt-20 px-4 pb-24 sm:px-6 lg:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-orange-600 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                Curated Menu
              </span>
              <h2 className="font-display mt-1 text-3xl font-bold tracking-tight text-[#1F1814] sm:text-4xl">
                Explore Our Dishes
              </h2>
            </div>
            <p className="text-sm text-[#6B5B50]">
              Showing <strong className="text-[#1F1814]">{filteredItems.length}</strong>{' '}
              {filteredItems.length === 1 ? 'dish' : 'dishes'}
              {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            </p>
          </motion.div>

          {/* Filter & Search Bar */}
          <div className="mb-8">
            <CategoryFilter
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              counts={categoryCounts}
            />
          </div>

          {/* Menu Grid */}
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredItems.map((item, idx) => (
                  <FoodCard
                    key={item.id}
                    item={item}
                    index={idx}
                    quantityInCart={cartQuantityMap[item.id] || 0}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-stone-300 bg-white/70 px-6 py-16 text-center"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                <SearchX className="h-8 w-8" />
              </div>
              <h3 className="font-display mt-4 text-xl font-bold text-[#1F1814]">
                No dishes matched &ldquo;{searchQuery}&rdquo;
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-[#6B5B50]">
                Try searching for another dish name or switch back to All
                categories.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 cursor-pointer rounded-full bg-orange-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-orange-700"
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </section>
      </main>

      <Footer
        onNavigate={scrollToSection}
        onSelectCategory={setActiveCategory}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Sticky Floating Cart Pill on Mobile when cart has items */}
      <AnimatePresence>
        {totalItems > 0 && !isCartOpen && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed inset-x-4 bottom-4 z-30 md:hidden"
          >
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-[#1F1814] px-5 py-3.5 text-white shadow-2xl shadow-stone-950/30"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div className="text-left">
                  <p className="text-xs text-white/75">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} in cart
                  </p>
                  <p className="text-sm font-bold">{formatINR(subtotal)}</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-400">
                View Cart <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={() => scrollToSection('menu')}
      />
    </div>
  );
}
