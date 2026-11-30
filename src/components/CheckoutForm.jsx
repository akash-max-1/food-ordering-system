import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  User,
  MapPin,
  Phone,
  CreditCard,
  Smartphone,
  Banknote,
  ShieldCheck,
} from 'lucide-react';
import { formatINR } from '../utils/formatCurrency';

const PAYMENT_METHODS = [
  { id: 'upi', label: 'UPI / GPay', icon: Smartphone },
  { id: 'card', label: 'Card', icon: CreditCard },
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote },
];

export default function CheckoutForm({
  items,
  totalItems,
  subtotal,
  deliveryFee,
  taxes,
  grandTotal,
  onBackToCart,
  onSubmitOrder,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      nextErrors.phone = 'Enter a valid 10-digit phone number.';
    }
    if (!address.trim() || address.trim().length < 10) {
      nextErrors.address = 'Please enter your complete delivery address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmitOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      paymentMethod,
    });
  };

  return (
    <motion.form
      key="checkout-step"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -24 }}
      transition={{ duration: 0.25 }}
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-1 flex-col overflow-hidden"
    >
      {/* Sub-header */}
      <div className="border-b border-stone-200/80 px-6 py-3">
        <button
          type="button"
          onClick={onBackToCart}
          className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#6B5B50] transition-colors hover:text-orange-600"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Cart</span>
        </button>
      </div>

      {/* Scrollable form body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
        {/* Customer Name */}
        <div>
          <label
            htmlFor="checkout-name"
            className="mb-1.5 block text-xs font-bold tracking-wide text-[#1F1814] uppercase"
          >
            Customer Name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9C8B7E]" />
            <input
              id="checkout-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
              }}
              placeholder="Aarav Sharma"
              className={`w-full rounded-2xl border bg-white py-3 pr-4 pl-10 text-sm text-[#1F1814] placeholder-[#9C8B7E] transition-all focus:ring-4 focus:outline-none ${
                errors.name
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
                  : 'border-stone-200 focus:border-orange-500 focus:ring-orange-500/15'
              }`}
            />
          </div>
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.name}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="checkout-phone"
            className="mb-1.5 block text-xs font-bold tracking-wide text-[#1F1814] uppercase"
          >
            Mobile Number
          </label>
          <div className="relative">
            <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9C8B7E]" />
            <input
              id="checkout-phone"
              type="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
              }}
              placeholder="98765 43210"
              className={`w-full rounded-2xl border bg-white py-3 pr-4 pl-10 text-sm text-[#1F1814] placeholder-[#9C8B7E] transition-all focus:ring-4 focus:outline-none ${
                errors.phone
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
                  : 'border-stone-200 focus:border-orange-500 focus:ring-orange-500/15'
              }`}
            />
          </div>
          {errors.phone && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.phone}</p>
          )}
        </div>

        {/* Delivery Address */}
        <div>
          <label
            htmlFor="checkout-address"
            className="mb-1.5 block text-xs font-bold tracking-wide text-[#1F1814] uppercase"
          >
            Delivery Address
          </label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 text-[#9C8B7E]" />
            <textarea
              id="checkout-address"
              rows={3}
              value={address}
              onChange={(e) => {
                setAddress(e.target.value);
                if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
              }}
              placeholder="Flat 402, Palm Grove Residency, Indiranagar, Bengaluru 560038"
              className={`w-full resize-none rounded-2xl border bg-white py-3 pr-4 pl-10 text-sm text-[#1F1814] placeholder-[#9C8B7E] transition-all focus:ring-4 focus:outline-none ${
                errors.address
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/15'
                  : 'border-stone-200 focus:border-orange-500 focus:ring-orange-500/15'
              }`}
            />
          </div>
          {errors.address && (
            <p className="mt-1 text-xs font-medium text-rose-600">{errors.address}</p>
          )}
        </div>

        {/* Payment Method */}
        <div>
          <span className="mb-2 block text-xs font-bold tracking-wide text-[#1F1814] uppercase">
            Payment Method
          </span>
          <div className="grid grid-cols-3 gap-2">
            {PAYMENT_METHODS.map((method) => {
              const Icon = method.icon;
              const selected = paymentMethod === method.id;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border px-2 py-3 text-center text-xs font-semibold transition-all ${
                    selected
                      ? 'border-orange-500 bg-orange-50 text-orange-700 shadow-sm'
                      : 'border-stone-200 bg-white text-[#6B5B50] hover:border-orange-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{method.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Order Summary Box */}
        <div className="rounded-2xl border border-orange-950/10 bg-white p-4 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="font-display text-sm font-bold text-[#1F1814]">
              Order Summary ({totalItems} {totalItems === 1 ? 'item' : 'items'})
            </h3>
          </div>
          <ul className="max-h-36 space-y-2 overflow-y-auto pr-1 text-xs">
            {items.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-2 text-[#6B5B50]"
              >
                <span className="truncate font-medium text-[#1F1814]">
                  {item.quantity} × {item.name}
                </span>
                <span className="shrink-0 font-semibold text-[#1F1814]">
                  {formatINR(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 space-y-1.5 border-t border-stone-100 pt-3 text-xs text-[#6B5B50]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-[#1F1814]">{formatINR(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="font-medium text-[#1F1814]">
                {deliveryFee === 0 ? (
                  <span className="font-semibold text-emerald-600">FREE</span>
                ) : (
                  formatINR(deliveryFee)
                )}
              </span>
            </div>
            <div className="flex justify-between">
              <span>GST (5%)</span>
              <span className="font-medium text-[#1F1814]">{formatINR(taxes)}</span>
            </div>
            <div className="flex justify-between border-t border-stone-100 pt-2 text-sm font-bold text-[#1F1814]">
              <span>Total Payable</span>
              <span className="text-orange-600">{formatINR(grandTotal)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Footer */}
      <div className="border-t border-stone-200/80 bg-white px-6 py-4">
        <motion.button
          type="submit"
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.97 }}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-orange-600 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-600/25 transition-colors hover:bg-orange-700"
        >
          <ShieldCheck className="h-4 w-4" />
          <span>Place Order • {formatINR(grandTotal)}</span>
        </motion.button>
      </div>
    </motion.form>
  );
}
