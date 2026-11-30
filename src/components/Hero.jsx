import { motion } from 'framer-motion';
import { ArrowRight, Clock, Sparkles, Star, ShieldCheck } from 'lucide-react';
import FoodImage from './FoodImage';

export default function Hero({ onExploreMenu, onQuickCategory }) {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle warm ambient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-orange-200/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 -left-24 h-80 w-80 rounded-full bg-amber-200/35 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-orange-700 shadow-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-orange-500" />
            <span>Handcrafted to order • Free delivery above ₹499</span>
          </motion.div>

          <h1 className="font-display mt-5 text-4xl font-bold tracking-tight text-[#1F1814] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            Cravings crafted{' '}
            <span className="relative inline-block text-orange-600">
              warm &amp; fresh
              <svg
                className="absolute -bottom-1.5 left-0 w-full text-orange-300"
                viewBox="0 0 220 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9.5C58 2.5 162 2.5 218 8.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            , delivered fast.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#6B5B50] sm:text-lg">
            From wood-fired sourdough pizzas and smashed brioche burgers to
            slow-simmered Indian classics—every plate leaves our kitchen piping
            hot in under 30 minutes.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.96 }}
              onClick={onExploreMenu}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-orange-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-orange-700 sm:text-base"
            >
              <span>Order Now</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onQuickCategory('Indian')}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#1F1814] shadow-sm transition-colors hover:border-orange-300 hover:bg-orange-50/70 sm:text-base"
            >
              Explore Indian Specials
            </motion.button>
          </div>

          {/* Trust metrics */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-stone-200/80 pt-6">
            <div>
              <div className="flex items-center gap-1.5 text-lg font-bold text-[#1F1814] sm:text-xl">
                <Clock className="h-4 w-4 text-orange-500" />
                <span>25 min</span>
              </div>
              <p className="mt-0.5 text-xs text-[#6B5B50]">Avg. Delivery</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-lg font-bold text-[#1F1814] sm:text-xl">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span>4.9 / 5</span>
              </div>
              <p className="mt-0.5 text-xs text-[#6B5B50]">12k+ Reviews</p>
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-lg font-bold text-[#1F1814] sm:text-xl">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                <span>100%</span>
              </div>
              <p className="mt-0.5 text-xs text-[#6B5B50]">Fresh Ingredients</p>
            </div>
          </div>
        </motion.div>

        {/* Right Hero Visual Composition */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Main circular/rounded showcase card */}
            <div className="animate-float-slow relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-3 shadow-2xl shadow-orange-950/10">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-[#F6EDE2]">
                <FoodImage
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=85"
                  alt="Signature chef feast platter with gourmet dishes"
                  category="Chef's Feast"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-end justify-between text-white">
                  <div>
                    <span className="inline-block rounded-full bg-orange-500/90 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase backdrop-blur-sm">
                      Chef&apos;s Pick
                    </span>
                    <p className="font-display mt-1 text-lg font-semibold sm:text-xl">
                      Fresh from the Ember Kitchen
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Delivery Pill */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
              className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl border border-orange-100 bg-white/95 px-4 py-3 shadow-xl shadow-stone-900/10 backdrop-blur-md sm:-left-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-[#6B5B50]">Express Dispatch</p>
                <p className="text-sm font-bold text-[#1F1814]">20 – 30 mins</p>
              </div>
            </motion.div>

            {/* Floating Rating Pill */}
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55, duration: 0.5 }}
              className="absolute -top-4 -right-2 flex items-center gap-2.5 rounded-2xl border border-orange-100 bg-white/95 px-4 py-2.5 shadow-xl shadow-stone-900/10 backdrop-blur-md sm:-right-4"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-600">
                <Star className="h-4 w-4 fill-amber-500 text-amber-500" />
              </div>
              <div>
                <p className="text-sm font-bold text-[#1F1814]">4.9 Rating</p>
                <p className="text-[11px] font-medium text-[#6B5B50]">Top Rated Kitchen</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
