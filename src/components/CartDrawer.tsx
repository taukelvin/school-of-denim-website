import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { buildCartCheckoutMessage, formatUsd, type CartItem } from '../utils/whatsapp';
import { GarmentVisual } from './GarmentVisual';
import { WhatsAppIcon } from './WhatsAppIcon';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
  onCheckoutWhatsApp: (message: string) => void;
}

export function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onCheckoutWhatsApp,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [orderNote, setOrderNote] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + (item.product.price ?? 0) * item.quantity,
    0,
  );
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const message = buildCartCheckoutMessage(items, customerName, orderNote);
    onCheckoutWhatsApp(message);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-[#0F1215] border-l border-white/[0.10] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-white/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-4 h-4 text-[#89ABC9]" aria-hidden="true" />
            <h2 id="bag-drawer-title" className="font-display text-2xl font-semibold tracking-[0.03em] text-white">
              Your Bag
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#A5A5A5]">({totalUnits})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-10 h-10 text-white hover:bg-[#171A1D] rounded-sm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <ShoppingBag className="w-8 h-8 text-[#5C7FA3] mb-4 opacity-70" aria-hidden="true" />
            <p className="text-base font-medium text-white mb-1">Your bag is empty</p>
            <p className="text-sm text-[#A5A5A5] max-w-xs">
              Add jeans, jorts, or a matching two-piece denim set to prepare your WhatsApp order message.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 h-11 px-6 text-sm font-medium text-white bg-[#171A1D] hover:bg-[#23272C] border border-white/[0.12] rounded-sm cursor-pointer"
            >
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex gap-4 pb-5 border-b border-white/[0.08]">
                  <div className="w-20 aspect-[3/4] shrink-0 bg-[#171A1D] overflow-hidden">
                    <GarmentVisual product={product} />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{product.name}</p>
                        <p className="text-xs text-[#A5A5A5] mt-0.5">{product.category}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="p-1.5 text-[#A5A5A5] hover:text-white cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3">
                      <div className="flex items-center border border-white/[0.12] rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, -1)}
                          aria-label={`Decrease ${product.name} quantity`}
                          className="inline-flex items-center justify-center w-8 h-8 text-white hover:bg-[#171A1D] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs tabular-nums text-white">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, 1)}
                          aria-label={`Increase ${product.name} quantity`}
                          className="inline-flex items-center justify-center w-8 h-8 text-white hover:bg-[#171A1D] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="font-mono text-sm tabular-nums text-white">
                        {product.price !== null ? formatUsd(product.price * quantity) : 'Enquiry'}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Optional WhatsApp order context */}
              <div className="space-y-3 pt-2">
                <div>
                  <label htmlFor="bag-customer-name" className="block text-xs text-[#A5A5A5] mb-1.5">
                    Your name (optional)
                  </label>
                  <input
                    id="bag-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tendai M."
                    className="w-full h-11 px-3.5 bg-[#171A1D] border border-white/[0.10] focus:border-[#5C7FA3] focus:outline-none text-sm text-white placeholder:text-[#6C7278] rounded-sm"
                  />
                </div>
                <div>
                  <label htmlFor="bag-order-note" className="block text-xs text-[#A5A5A5] mb-1.5">
                    Preferred waist / sizes or notes (optional)
                  </label>
                  <textarea
                    id="bag-order-note"
                    rows={2}
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Share sizing preferences or custom questions"
                    className="w-full p-3 bg-[#171A1D] border border-white/[0.10] focus:border-[#5C7FA3] focus:outline-none text-sm text-white placeholder:text-[#6C7278] rounded-sm resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-white/[0.08] bg-[#0B0D10] space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[#A5A5A5]">Estimated subtotal</span>
                <span className="font-mono text-lg tabular-nums text-white">{formatUsd(subtotal)} USD</span>
              </div>

              <p className="text-xs leading-relaxed text-[#A5A5A5]">
                No online card payment is taken here. Confirm stock, sizing, payment arrangements, and collection directly with School of Denim on WhatsApp.
              </p>

              <button
                type="button"
                onClick={handleCheckout}
                className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 text-sm font-semibold text-[#051A0D] bg-[#25D366] hover:bg-[#1EBE5B] rounded-sm transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>Send Order on WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={onClearBag}
                className="w-full text-xs text-[#A5A5A5] hover:text-white py-1 transition-colors cursor-pointer"
              >
                Clear bag
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
