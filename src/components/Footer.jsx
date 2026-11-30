import { Flame, ShoppingBag } from 'lucide-react';
import { CATEGORIES } from '../data/menuData';

export default function Footer({ onNavigate, onSelectCategory, onOpenCart }) {
  return (
    <footer className="border-t border-orange-950/10 bg-[#F6EDE2]/65">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="inline-flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-600 text-white shadow-sm">
              <Flame className="h-4 w-4" />
            </span>
            <span className="font-display text-lg font-bold text-[#1F1814]">
              Saffron &amp; Ember
            </span>
          </a>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6B5B50]">
            Freshly prepared comfort classics and regional favourites, delivered
            warm to your table every day from 11 AM to 11 PM.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-[#1F1814] uppercase">
            Quick Categories
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => {
                  onSelectCategory(category);
                  onNavigate('menu');
                }}
                className="cursor-pointer rounded-full border border-stone-200 bg-white px-3 py-1 text-xs font-semibold text-[#6B5B50] transition-colors hover:border-orange-300 hover:text-orange-600"
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end">
          <h3 className="text-xs font-bold tracking-wider text-[#1F1814] uppercase">
            Ready to Order?
          </h3>
          <button
            type="button"
            onClick={onOpenCart}
            className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1F1814] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Open Your Cart</span>
          </button>
        </div>
      </div>

      <div className="border-t border-orange-950/8 py-4 text-center text-xs text-[#6B5B50]">
        © {new Date().getFullYear()} Saffron &amp; Ember Kitchen. All prices in INR (₹).
      </div>
    </footer>
  );
}
