import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Plus, Check, Clock, ShoppingBag } from 'lucide-react';
import FoodImage from './FoodImage';
import { formatINR } from '../utils/formatCurrency';

export default function FoodCard({ item, index, quantityInCart, onAddToCart }) {
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.045, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-orange-950/8 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl hover:shadow-orange-950/10"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F6EDE2]">
        <FoodImage
          src={item.image}
          alt={item.name}
          category={item.category}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
        />

        {/* Top Badges */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1F1814] shadow-sm backdrop-blur-sm">
            <span
              className={`h-2 w-2 rounded-full ${
                item.isVeg ? 'bg-emerald-600' : 'bg-rose-600'
              }`}
              title={item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
            />
            {item.category}
          </span>

          {item.isBestseller && (
            <span className="rounded-full bg-orange-600 px-2.5 py-1 text-[11px] font-bold tracking-wide text-white shadow-sm">
              Bestseller
            </span>
          )}
        </div>

        {/* Rating Pill */}
        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#1F1814]/85 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          <span>{item.rating.toFixed(1)}</span>
          <span className="text-[11px] text-white/70">({item.reviews})</span>
        </div>

        {/* Prep Time Pill */}
        <div className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#6B5B50] shadow-sm backdrop-blur-sm">
          <Clock className="h-3 w-3 text-orange-500" />
          <span>{item.prepTime}</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-lg leading-snug font-bold text-[#1F1814] transition-colors group-hover:text-orange-700">
            {item.name}
          </h3>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#6B5B50]">
          {item.description}
        </p>

        {/* Price + Action */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-stone-100 pt-4">
          <div>
            <span className="block text-[11px] font-medium text-[#9C8B7E] uppercase">
              Price
            </span>
            <span className="text-xl font-bold tracking-tight text-[#1F1814]">
              {formatINR(item.price)}
            </span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.03 }}
            onClick={handleAdd}
            className={`relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-full px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors ${
              justAdded
                ? 'bg-emerald-600 text-white shadow-emerald-600/25'
                : 'bg-orange-600 text-white shadow-orange-600/20 hover:bg-orange-700'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {justAdded ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center gap-1.5"
                >
                  <Check className="h-4 w-4" />
                  <span>Added!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center gap-1.5"
                >
                  {quantityInCart > 0 ? (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>Add ({quantityInCart})</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
