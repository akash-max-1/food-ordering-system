import { motion } from 'framer-motion';
import {
  Search,
  X,
  LayoutGrid,
  Pizza,
  Sandwich,
  Soup,
  Cookie,
  IceCreamBowl,
} from 'lucide-react';

const CATEGORY_ICONS = {
  All: LayoutGrid,
  Pizza: Pizza,
  Burgers: Sandwich,
  Indian: Soup,
  Snacks: Cookie,
  Desserts: IceCreamBowl,
};

export default function CategoryFilter({
  categories,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  counts,
}) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      {/* Category Pills */}
      <div
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1"
        role="tablist"
        aria-label="Food categories"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;
          const Icon = CATEGORY_ICONS[category] || LayoutGrid;
          const count = counts[category] ?? 0;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`relative flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none ${
                isActive
                  ? 'text-white'
                  : 'border border-stone-200/90 bg-white text-[#6B5B50] hover:border-orange-300 hover:text-[#1F1814]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeCategoryPill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-orange-600 shadow-md shadow-orange-600/25"
                />
              )}
              <Icon className="relative z-10 h-4 w-4" />
              <span className="relative z-10">{category}</span>
              <span
                className={`relative z-10 rounded-full px-1.5 py-0.5 text-[11px] font-bold ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-[#FFF9F2] text-[#6B5B50]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Bar */}
      <div className="relative w-full lg:w-80">
        <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#6B5B50]" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search dishes (e.g. Biryani, Pizza)..."
          aria-label="Search food items by name"
          className="w-full rounded-full border border-stone-200/90 bg-white py-2.5 pr-10 pl-11 text-sm text-[#1F1814] placeholder-[#9C8B7E] shadow-sm transition-all focus:border-orange-500 focus:ring-4 focus:ring-orange-500/15 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
            className="absolute top-1/2 right-3 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#6B5B50] transition-colors hover:bg-orange-100 hover:text-orange-700"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
