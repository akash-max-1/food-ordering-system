import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  UtensilsCrossed,
  Clock,
  MapPin,
} from 'lucide-react';
import FoodImage from './FoodImage';
import CheckoutForm from './CheckoutForm';
import { formatINR } from '../utils/formatCurrency';

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_CHARGE = 40;
const GST_RATE = 0.05;

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}) {
  const [view, setView] = useState('cart'); // 'cart' | 'checkout' | 'success'
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_CHARGE;
  const taxes = Math.round(subtotal * GST_RATE);
  const grandTotal = subtotal + deliveryFee + taxes;
  const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  // Reset view to cart whenever drawer closes after a completed order
  useEffect(() => {
    if (!isOpen && view === 'success') {
      const timer = window.setTimeout(() => {
        setView('cart');
        setConfirmedOrder(null);
      }, 300);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen, view]);

  // If cart becomes empty while in checkout, return to cart view
  useEffect(() => {
    if (items.length === 0 && view === 'checkout') {
      setView('cart');
    }
  }, [items.length, view]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handlePlaceOrder = (customerDetails) => {
    const orderNumber = `SE-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedOrder({
      orderId: orderNumber,
      customerName: customerDetails.customerName,
      address: customerDetails.address,
      paymentMethod: customerDetails.paymentMethod,
      totalItems,
      grandTotal,
      items: [...items],
    });
    onClearCart();
    setView('success');
  };

  const handleFinishAndBrowse = () => {
    onClose();
    onBrowseMenu();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart drawer"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1F1814]/45 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 310 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FFF9F2] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-stone-200/80 bg-white px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-display text-lg font-bold text-[#1F1814]">
                    {view === 'checkout'
                      ? 'Checkout'
                      : view === 'success'
                        ? 'Order Confirmed'
                        : 'Your Cart'}
                  </h2>
                  {view === 'cart' && (
                    <p className="text-xs font-medium text-[#6B5B50]">
                      {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-stone-200 bg-white text-[#6B5B50] transition-colors hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <AnimatePresence mode="wait">
              {view === 'success' && confirmedOrder ? (
                <motion.div
                  key="success-step"
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-1 flex-col items-center justify-center overflow-y-auto px-6 py-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0, rotate: -25 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.1 }}
                    className="relative flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 shadow-lg shadow-emerald-600/15"
                  >
                    <CheckCircle2 className="h-10 w-10" />
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0.8 }}
                      animate={{ scale: 1.5, opacity: 0 }}
                      transition={{ duration: 1.1, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border-2 border-emerald-400"
                    />
                  </motion.div>

                  <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    Order #{confirmedOrder.orderId}
                  </span>

                  <h3 className="font-display mt-3 text-2xl font-bold text-[#1F1814]">
                    Thank you, {confirmedOrder.customerName}!
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B5B50]">
                    Your order is now sizzling in our kitchen and will be at your
                    doorstep shortly.
                  </p>

                  <div className="mt-6 w-full space-y-3 rounded-2xl border border-stone-200/80 bg-white p-4 text-left shadow-sm">
                    <div className="flex items-center gap-2.5 text-xs text-[#6B5B50]">
                      <Clock className="h-4 w-4 shrink-0 text-orange-500" />
                      <span>
                        Estimated arrival:{' '}
                        <strong className="text-[#1F1814]">25 – 30 mins</strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 text-xs text-[#6B5B50]">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <span className="line-clamp-2">{confirmedOrder.address}</span>
                    </div>
                    <div className="border-t border-stone-100 pt-2.5">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#1F1814]">
                        <span>
                          {confirmedOrder.totalItems}{' '}
                          {confirmedOrder.totalItems === 1 ? 'item' : 'items'} paid via{' '}
                          {confirmedOrder.paymentMethod.toUpperCase()}
                        </span>
                        <span className="text-sm font-bold text-orange-600">
                          {formatINR(confirmedOrder.grandTotal)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleFinishAndBrowse}
                    className="mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-orange-700"
                  >
                    <span>Order More Food</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </motion.div>
              ) : view === 'checkout' ? (
                <CheckoutForm
                  items={items}
                  totalItems={totalItems}
                  subtotal={subtotal}
                  deliveryFee={deliveryFee}
                  taxes={taxes}
                  grandTotal={grandTotal}
                  onBackToCart={() => setView('cart')}
                  onSubmitOrder={handlePlaceOrder}
                />
              ) : items.length === 0 ? (
                /* Empty Cart State */
                <motion.div
                  key="empty-cart"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  className="flex flex-1 flex-col items-center justify-center px-8 text-center"
                >
                  <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-br from-orange-100 to-amber-50 shadow-inner">
                    <UtensilsCrossed className="h-14 w-14 text-orange-500" />
                    <span className="absolute -top-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-white text-xs font-bold text-orange-600 shadow-md">
                      0
                    </span>
                  </div>
                  <h3 className="font-display mt-6 text-2xl font-bold text-[#1F1814]">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6B5B50]">
                    Looks like you haven&apos;t added any dishes yet. Explore our
                    handcrafted menu and treat yourself!
                  </p>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={handleFinishAndBrowse}
                    className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-orange-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-orange-700"
                  >
                    <span>Browse Menu</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>
                </motion.div>
              ) : (
                /* Cart Items & Summary */
                <motion.div
                  key="filled-cart"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-1 flex-col overflow-hidden"
                >
                  {/* Free Delivery Banner */}
                  <div className="border-b border-orange-100 bg-orange-50/80 px-6 py-3">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      {amountForFreeDelivery > 0 ? (
                        <span className="text-[#6B5B50]">
                          Add{' '}
                          <strong className="text-orange-600">
                            {formatINR(amountForFreeDelivery)}
                          </strong>{' '}
                          more for FREE delivery
                        </span>
                      ) : (
                        <span className="text-emerald-700">
                          You unlocked FREE delivery!
                        </span>
                      )}
                      <span className="text-orange-600">
                        {Math.min(
                          100,
                          Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
                        )}
                        %
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-orange-200/70">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{
                          width: `${Math.min(
                            100,
                            (subtotal / FREE_DELIVERY_THRESHOLD) * 100
                          )}%`,
                        }}
                        transition={{ duration: 0.4 }}
                        className={`h-full rounded-full ${
                          amountForFreeDelivery === 0
                            ? 'bg-emerald-500'
                            : 'bg-orange-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Items List */}
                  <div className="flex-1 space-y-3 overflow-y-auto px-6 py-4">
                    <div className="flex items-center justify-between pb-1">
                      <span className="text-xs font-semibold tracking-wide text-[#9C8B7E] uppercase">
                        Order Items
                      </span>
                      <button
                        type="button"
                        onClick={onClearCart}
                        className="cursor-pointer text-xs font-semibold text-rose-600 transition-colors hover:text-rose-700"
                      >
                        Clear All
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40, transition: { duration: 0.2 } }}
                          className="flex gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-3 shadow-xs"
                        >
                          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F6EDE2]">
                            <FoodImage
                              src={item.image}
                              alt={item.name}
                              category={item.category}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="line-clamp-1 text-sm font-bold text-[#1F1814]">
                                {item.name}
                              </h4>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.name} from cart`}
                                className="shrink-0 cursor-pointer rounded-lg p-1 text-[#9C8B7E] transition-colors hover:bg-rose-50 hover:text-rose-600"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <p className="text-xs text-[#6B5B50]">
                              {formatINR(item.price)} each
                            </p>

                            <div className="mt-2 flex items-center justify-between">
                              {/* Quantity Stepper (min 1) */}
                              <div className="inline-flex items-center rounded-full border border-stone-200 bg-[#FFF9F2] p-0.5">
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  disabled={item.quantity <= 1}
                                  onClick={() =>
                                    onUpdateQuantity(item.id, item.quantity - 1)
                                  }
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#1F1814] transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
                                >
                                  <Minus className="h-3.5 w-3.5" />
                                </motion.button>
                                <span
                                  className="min-w-7 text-center text-xs font-bold text-[#1F1814]"
                                  aria-live="polite"
                                >
                                  {item.quantity}
                                </span>
                                <motion.button
                                  type="button"
                                  whileTap={{ scale: 0.85 }}
                                  onClick={() =>
                                    onUpdateQuantity(item.id, item.quantity + 1)
                                  }
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#1F1814] transition-colors hover:bg-white"
                                >
                                  <Plus className="h-3.5 w-3.5" />
                                </motion.button>
                              </div>

                              <span className="text-sm font-bold text-[#1F1814]">
                                {formatINR(item.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Bill Summary & Checkout CTA */}
                  <div className="border-t border-stone-200/80 bg-white px-6 py-5 shadow-[0_-4px_20px_rgba(31,24,20,0.04)]">
                    <div className="space-y-2 text-sm text-[#6B5B50]">
                      <div className="flex justify-between">
                        <span>
                          Subtotal ({totalItems}{' '}
                          {totalItems === 1 ? 'item' : 'items'})
                        </span>
                        <span className="font-semibold text-[#1F1814]">
                          {formatINR(subtotal)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Delivery Fee</span>
                        <span className="font-semibold text-[#1F1814]">
                          {deliveryFee === 0 ? (
                            <span className="text-emerald-600">FREE</span>
                          ) : (
                            formatINR(deliveryFee)
                          )}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Taxes (5% GST)</span>
                        <span className="font-semibold text-[#1F1814]">
                          {formatINR(taxes)}
                        </span>
                      </div>
                      <div className="flex justify-between border-t border-stone-100 pt-2.5 text-base font-bold text-[#1F1814]">
                        <span>Total</span>
                        <span className="text-orange-600">
                          {formatINR(grandTotal)}
                        </span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setView('checkout')}
                      className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-orange-700"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
