'use client'
import React, { useState, useMemo } from "react";
import { ShoppingBag, X, Plus, Minus, ArrowRight, Check, ArrowLeft } from "lucide-react";

/* ---------------------------------------------------------------------
   MOCK DATA — shaped exactly like the Supabase schema:
   categories, products, product_variants, customization_groups,
   customization_options, product_customization_groups (junction)
--------------------------------------------------------------------- */

const CATEGORIES = [
  { id: 1, name: "Frames" },
  { id: 2, name: "Photo Prints" },
  { id: 3, name: "Packets" },
];

const PRODUCTS = [
  { id: 1, category_id: 1, name: "Oak Gallery Frame", description: "Solid oak moulding with a museum-depth rebate for prints up to 1/4\".", gradient: "linear-gradient(135deg,#C89B6D,#8C6A45)" },
  { id: 2, category_id: 1, name: "Black Steel Frame", description: "Powder-coated steel profile, hairline thin, for a modern gallery wall.", gradient: "linear-gradient(135deg,#3A3A3A,#111111)" },
  { id: 3, category_id: 1, name: "Walnut Box Frame", description: "Deep-set walnut box frame that lets the print float above the mat.", gradient: "linear-gradient(135deg,#6B4A36,#3D2A1F)" },
  { id: 4, category_id: 2, name: "Matte Fine Art Print", description: "100% cotton rag paper, archival pigment ink, zero glare.", gradient: "linear-gradient(135deg,#EDE6D6,#C9BFA4)" },
  { id: 5, category_id: 2, name: "Glossy Photo Print", description: "Classic lab-glossy finish with deep blacks and true color.", gradient: "linear-gradient(135deg,#8FA7C7,#3E5C7E)" },
  { id: 6, category_id: 2, name: "Metallic Print", description: "Pearlescent metallic paper that gives images a luminous depth.", gradient: "linear-gradient(135deg,#B7C4C9,#5C7A82)" },
  { id: 7, category_id: 3, name: "Gallery Bundle — Oak", description: "Your print, framed in oak and ready to hang. One box, one order.", gradient: "linear-gradient(135deg,#C89B6D,#6B4A36)" },
  { id: 8, category_id: 3, name: "Gallery Bundle — Steel", description: "Your print, framed in black steel and ready to hang.", gradient: "linear-gradient(135deg,#8FA7C7,#222222)" },
  { id: 9, category_id: 3, name: "Statement Bundle — Walnut", description: "Large-format print in a deep walnut box frame.", gradient: "linear-gradient(135deg,#B7C4C9,#3D2A1F)" },
];

const VARIANTS = [
  // Frames
  { id: 101, product_id: 1, size_label: "8×10", dimensions: "8 × 10 in", price: 48, stock: 24 },
  { id: 102, product_id: 1, size_label: "11×14", dimensions: "11 × 14 in", price: 62, stock: 18 },
  { id: 103, product_id: 1, size_label: "16×20", dimensions: "16 × 20 in", price: 89, stock: 9 },
  { id: 104, product_id: 2, size_label: "8×10", dimensions: "8 × 10 in", price: 44, stock: 30 },
  { id: 105, product_id: 2, size_label: "11×14", dimensions: "11 × 14 in", price: 58, stock: 21 },
  { id: 106, product_id: 2, size_label: "16×20", dimensions: "16 × 20 in", price: 82, stock: 12 },
  { id: 107, product_id: 3, size_label: "11×14", dimensions: "11 × 14 in", price: 74, stock: 14 },
  { id: 108, product_id: 3, size_label: "16×20", dimensions: "16 × 20 in", price: 104, stock: 7 },
  // Photo prints
  { id: 201, product_id: 4, size_label: "8×10", dimensions: "8 × 10 in", price: 18, stock: 999 },
  { id: 202, product_id: 4, size_label: "11×14", dimensions: "11 × 14 in", price: 26, stock: 999 },
  { id: 203, product_id: 4, size_label: "16×20", dimensions: "16 × 20 in", price: 39, stock: 999 },
  { id: 204, product_id: 5, size_label: "8×10", dimensions: "8 × 10 in", price: 12, stock: 999 },
  { id: 205, product_id: 5, size_label: "11×14", dimensions: "11 × 14 in", price: 19, stock: 999 },
  { id: 206, product_id: 5, size_label: "16×20", dimensions: "16 × 20 in", price: 29, stock: 999 },
  { id: 207, product_id: 6, size_label: "11×14", dimensions: "11 × 14 in", price: 34, stock: 999 },
  { id: 208, product_id: 6, size_label: "16×20", dimensions: "16 × 20 in", price: 49, stock: 999 },
  // Packets
  { id: 301, product_id: 7, size_label: "8×10", dimensions: "8 × 10 in", price: 62, stock: 20 },
  { id: 302, product_id: 7, size_label: "11×14", dimensions: "11 × 14 in", price: 84, stock: 15 },
  { id: 303, product_id: 8, size_label: "8×10", dimensions: "8 × 10 in", price: 58, stock: 22 },
  { id: 304, product_id: 8, size_label: "11×14", dimensions: "11 × 14 in", price: 79, stock: 16 },
  { id: 305, product_id: 9, size_label: "16×20", dimensions: "16 × 20 in", price: 148, stock: 6 },
  { id: 306, product_id: 9, size_label: "20×24", dimensions: "20 × 24 in", price: 189, stock: 4 },
];

const CUSTOMIZATION_GROUPS = [
  { id: 1, name: "Frame Finish" },
  { id: 2, name: "Mat Border" },
  { id: 3, name: "Print Finish" },
];

const CUSTOMIZATION_OPTIONS = [
  { id: 1001, group_id: 1, option_value: "Natural Oak", extra_price: 0, swatch: "#C89B6D" },
  { id: 1002, group_id: 1, option_value: "Espresso Stain", extra_price: 8, swatch: "#4A342A" },
  { id: 1003, group_id: 1, option_value: "Matte Black", extra_price: 5, swatch: "#1C1B19" },
  { id: 1004, group_id: 1, option_value: "Brushed Silver", extra_price: 10, swatch: "#B9BCC0" },

  { id: 2001, group_id: 2, option_value: "No Mat", extra_price: 0, swatch: "transparent" },
  { id: 2002, group_id: 2, option_value: "Snow White", extra_price: 6, swatch: "#FAFAF8" },
  { id: 2003, group_id: 2, option_value: "Warm Ivory", extra_price: 6, swatch: "#EFE6D3" },
  { id: 2004, group_id: 2, option_value: "Charcoal", extra_price: 8, swatch: "#3A3A38" },

  { id: 3001, group_id: 3, option_value: "Matte", extra_price: 0, swatch: "#D8D2C4" },
  { id: 3002, group_id: 3, option_value: "Glossy", extra_price: 0, swatch: "#8FA7C7" },
  { id: 3003, group_id: 3, option_value: "Metallic", extra_price: 12, swatch: "#B7C4C9" },
  { id: 3004, group_id: 3, option_value: "Textured Fine Art", extra_price: 15, swatch: "#C9BFA4" },
];

// junction table: product_customization_groups (product_id, customization_group_id)
const PRODUCT_CUSTOMIZATION_GROUPS = [
  { product_id: 1, customization_group_id: 1 }, { product_id: 1, customization_group_id: 2 },
  { product_id: 2, customization_group_id: 1 }, { product_id: 2, customization_group_id: 2 },
  { product_id: 3, customization_group_id: 1 }, { product_id: 3, customization_group_id: 2 },
  { product_id: 4, customization_group_id: 3 },
  { product_id: 5, customization_group_id: 3 },
  { product_id: 6, customization_group_id: 3 },
  { product_id: 7, customization_group_id: 1 }, { product_id: 7, customization_group_id: 2 }, { product_id: 7, customization_group_id: 3 },
  { product_id: 8, customization_group_id: 1 }, { product_id: 8, customization_group_id: 2 }, { product_id: 8, customization_group_id: 3 },
  { product_id: 9, customization_group_id: 1 }, { product_id: 9, customization_group_id: 2 }, { product_id: 9, customization_group_id: 3 },
];

/* ---------------------------------------------------------------------
   HELPERS
--------------------------------------------------------------------- */

const getVariants = (productId) => VARIANTS.filter((v) => v.product_id === productId);
const getGroupsForProduct = (productId) =>
  PRODUCT_CUSTOMIZATION_GROUPS.filter((j) => j.product_id === productId)
    .map((j) => CUSTOMIZATION_GROUPS.find((g) => g.id === j.customization_group_id));
const getOptionsForGroup = (groupId) => CUSTOMIZATION_OPTIONS.filter((o) => o.group_id === groupId);
const getMinPrice = (productId) => Math.min(...getVariants(productId).map((v) => v.price));
const fmt = (n) => `$${n.toFixed(2)}`;

/* ---------------------------------------------------------------------
   VISUAL: nested frame mockup — the shop's signature element
--------------------------------------------------------------------- */

function FrameMockup({ gradient, frameColor, matColor, size = "card" }) {
  const isHero = size === "hero";
  return (
    <div
      style={{
        background: frameColor || "#E3E0D8",
        padding: isHero ? 14 : 10,
        borderRadius: 3,
        boxShadow: "0 1px 2px rgba(0,0,0,0.08), 0 8px 24px rgba(0,0,0,0.08)",
        transition: "background 300ms ease",
      }}
    >
      <div
        style={{
          background: matColor === "transparent" ? "#FAFAF8" : (matColor || "#FAFAF8"),
          padding: isHero ? 20 : 14,
          transition: "background 300ms ease",
        }}
      >
        <div
          style={{
            background: gradient,
            width: "100%",
            aspectRatio: "4 / 5",
          }}
        />
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   PRODUCT CARD
--------------------------------------------------------------------- */

function ProductCard({ product, onOpen }) {
  const category = CATEGORIES.find((c) => c.id === product.category_id);
  return (
    <button
      onClick={() => onOpen(product)}
      className="text-left group"
      style={{ background: "transparent", border: "none", cursor: "pointer", padding: 0 }}
    >
      <FrameMockup gradient={product.gradient} frameColor="#E3E0D8" matColor="#FAFAF8" />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.08em" }} className="uppercase text-stone-500">
            {category?.name}
          </p>
          <h3
            style={{ fontFamily: "'Fraunces', serif" }}
            className="text-lg text-stone-900 mt-1 group-hover:opacity-70 transition-opacity"
          >
            {product.name}
          </h3>
        </div>
        <p style={{ fontFamily: "'IBM Plex Mono', monospace" }} className="text-sm text-stone-700 whitespace-nowrap pt-1">
          from {fmt(getMinPrice(product.id))}
        </p>
      </div>
    </button>
  );
}

/* ---------------------------------------------------------------------
   PILL SELECTOR (used for variants and customization options)
--------------------------------------------------------------------- */

function Pill({ active, onClick, children, swatch }) {
  return (
    <button
      onClick={onClick}
      className="transition-all"
      style={{
        fontFamily: "'IBM Plex Mono', monospace",
        fontSize: 12.5,
        padding: swatch ? "6px 12px 6px 8px" : "8px 14px",
        borderRadius: 999,
        border: active ? "1px solid #1C1B19" : "1px solid #E3E0D8",
        background: active ? "#1C1B19" : "#FFFFFF",
        color: active ? "#FAFAF8" : "#3A3A38",
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        cursor: "pointer",
      }}
    >
      {swatch && (
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: swatch === "transparent" ? "#FAFAF8" : swatch,
            border: "1px solid rgba(0,0,0,0.15)",
            display: "inline-block",
          }}
        />
      )}
      {children}
    </button>
  );
}

/* ---------------------------------------------------------------------
   PRODUCT DETAIL MODAL
--------------------------------------------------------------------- */

function ProductDetail({ product, onClose, onAddToCart }) {
  const variants = getVariants(product.id);
  const groups = getGroupsForProduct(product.id);
  const [variantId, setVariantId] = useState(variants[0].id);
  const [selectedOptions, setSelectedOptions] = useState(() => {
    const initial = {};
    groups.forEach((g) => {
      const opts = getOptionsForGroup(g.id);
      initial[g.id] = opts[0].id;
    });
    return initial;
  });
  const [qty, setQty] = useState(1);

  const variant = variants.find((v) => v.id === variantId);
  const optionExtra = Object.values(selectedOptions).reduce((sum, optId) => {
    const opt = CUSTOMIZATION_OPTIONS.find((o) => o.id === optId);
    return sum + (opt?.extra_price || 0);
  }, 0);
  const unitPrice = variant.price + optionExtra;
  const total = unitPrice * qty;

  const frameGroup = groups.find((g) => g.name === "Frame Finish");
  const matGroup = groups.find((g) => g.name === "Mat Border");
  const frameOpt = frameGroup && CUSTOMIZATION_OPTIONS.find((o) => o.id === selectedOptions[frameGroup.id]);
  const matOpt = matGroup && CUSTOMIZATION_OPTIONS.find((o) => o.id === selectedOptions[matGroup.id]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(28,27,25,0.5)" }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full overflow-y-auto"
        style={{
          background: "#FAFAF8",
          maxWidth: 880,
          maxHeight: "90vh",
          borderRadius: 4,
          boxShadow: "0 20px 60px rgba(0,0,0,0.25)",
        }}
      >
        <div className="grid md:grid-cols-2">
          {/* left: visual */}
          <div className="p-8 md:p-10 flex flex-col items-center justify-center" style={{ background: "#F1EEE6" }}>
            <div style={{ width: "100%", maxWidth: 320 }}>
              <FrameMockup
                gradient={product.gradient}
                frameColor={frameOpt ? frameOpt.swatch : "#E3E0D8"}
                matColor={matOpt ? matOpt.swatch : "#FAFAF8"}
                size="hero"
              />
            </div>
          </div>

          {/* right: info */}
          <div className="p-8 md:p-10 relative">
            <button
              onClick={onClose}
              aria-label="Close"
              style={{ position: "absolute", top: 20, right: 20, background: "none", border: "none", cursor: "pointer" }}
            >
              <X size={20} color="#3A3A38" />
            </button>

            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.08em" }} className="uppercase text-stone-500">
              {CATEGORIES.find((c) => c.id === product.category_id)?.name}
            </p>
            <h2 style={{ fontFamily: "'Fraunces', serif" }} className="text-3xl text-stone-900 mt-2 pr-8">
              {product.name}
            </h2>
            <p className="text-stone-600 mt-3 leading-relaxed" style={{ fontSize: 14.5 }}>
              {product.description}
            </p>

            {/* size */}
            <div className="mt-7">
              <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.06em" }} className="uppercase text-stone-500 mb-2">
                Size
              </p>
              <div className="flex flex-wrap gap-2">
                {variants.map((v) => (
                  <Pill key={v.id} active={v.id === variantId} onClick={() => setVariantId(v.id)}>
                    {v.size_label}
                  </Pill>
                ))}
              </div>
              {variant.stock <= 10 && (
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, color: "#C1443C" }} className="mt-2">
                  only {variant.stock} left at this size
                </p>
              )}
            </div>

            {/* customization groups */}
            {groups.map((g) => (
              <div className="mt-6" key={g.id}>
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.06em" }} className="uppercase text-stone-500 mb-2">
                  {g.name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {getOptionsForGroup(g.id).map((o) => (
                    <Pill
                      key={o.id}
                      swatch={o.swatch}
                      active={selectedOptions[g.id] === o.id}
                      onClick={() => setSelectedOptions((s) => ({ ...s, [g.id]: o.id }))}
                    >
                      {o.option_value}{o.extra_price > 0 ? ` +${fmt(o.extra_price)}` : ""}
                    </Pill>
                  ))}
                </div>
              </div>
            ))}

            {/* quantity + price */}
            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }} className="uppercase text-stone-500">Qty</p>
                <div className="flex items-center" style={{ border: "1px solid #E3E0D8", borderRadius: 999 }}>
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} style={{ padding: 8, background: "none", border: "none", cursor: "pointer" }}>
                    <Minus size={14} />
                  </button>
                  <span style={{ fontFamily: "'IBM Plex Mono', monospace", width: 24, textAlign: "center", fontSize: 13 }}>{qty}</span>
                  <button onClick={() => setQty((q) => q + 1)} style={{ padding: 8, background: "none", border: "none", cursor: "pointer" }}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <p style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl text-stone-900">{fmt(total)}</p>
            </div>

            <button
              onClick={() => {
                onAddToCart({
                  cartId: `${product.id}-${variantId}-${JSON.stringify(selectedOptions)}-${Date.now()}`,
                  product,
                  variant,
                  options: groups.map((g) => ({
                    group: g.name,
                    option: CUSTOMIZATION_OPTIONS.find((o) => o.id === selectedOptions[g.id]),
                  })),
                  qty,
                  unitPrice,
                });
                onClose();
              }}
              className="mt-6 w-full flex items-center justify-center gap-2"
              style={{
                background: "#1C1B19",
                color: "#FAFAF8",
                padding: "13px 20px",
                borderRadius: 999,
                border: "none",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 13,
                letterSpacing: "0.03em",
                cursor: "pointer",
              }}
            >
              Add to order — {fmt(total)}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   CART DRAWER — styled like a print order slip
--------------------------------------------------------------------- */

function CartDrawer({ items, onClose, onRemove, onPlaceOrder, orderNumber }) {
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.qty, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" style={{ background: "rgba(28,27,25,0.4)" }} onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="h-full flex flex-col"
        style={{ width: "100%", maxWidth: 420, background: "#FAFAF8", boxShadow: "-8px 0 30px rgba(0,0,0,0.15)" }}
      >
        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: "1px dashed #C9C4B6" }}>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12, letterSpacing: "0.06em" }} className="uppercase text-stone-500">
            Order Slip
          </p>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer" }}>
            <X size={20} color="#3A3A38" />
          </button>
        </div>

        {orderNumber ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <div
              style={{
                border: "1px solid #1C1B19",
                borderRadius: 4,
                padding: "24px 28px",
                transform: "rotate(-2deg)",
              }}
            >
              <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, letterSpacing: "0.1em" }} className="uppercase text-stone-500">Ticket No.</p>
              <p style={{ fontFamily: "'Fraunces', serif" }} className="text-3xl text-stone-900 mt-1">{orderNumber}</p>
            </div>
            <h3 style={{ fontFamily: "'Fraunces', serif" }} className="text-xl text-stone-900 mt-6">Order placed</h3>
            <p className="text-stone-600 mt-2 text-sm leading-relaxed">
              We're printing and framing your order now. A confirmation is on its way to your inbox.
            </p>
            <button
              onClick={onClose}
              className="mt-8"
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 13,
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid #1C1B19",
                background: "transparent",
                cursor: "pointer",
              }}
            >
              Continue browsing
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
            <p style={{ fontFamily: "'Fraunces', serif" }} className="text-xl text-stone-900">Your slip is empty</p>
            <p className="text-stone-500 mt-2 text-sm">Choose a print, a frame, or a bundle to begin.</p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.map((item, idx) => (
                <div key={item.cartId} style={{ paddingBottom: 16, marginBottom: 16, borderBottom: idx < items.length - 1 ? "1px dashed #C9C4B6" : "none" }}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p style={{ fontFamily: "'Fraunces', serif" }} className="text-stone-900">{item.product.name}</p>
                      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5 }} className="text-stone-500 mt-1">
                        {item.variant.size_label} · qty {item.qty}
                      </p>
                      {item.options.filter((o) => o.option).map((o, i) => (
                        <p key={i} style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5 }} className="text-stone-500">
                          {o.group}: {o.option.option_value}
                        </p>
                      ))}
                    </div>
                    <div className="text-right shrink-0">
                      <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 13 }} className="text-stone-900">
                        {fmt(item.unitPrice * item.qty)}
                      </p>
                      <button
                        onClick={() => onRemove(item.cartId)}
                        style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11, color: "#C1443C", background: "none", border: "none", cursor: "pointer", marginTop: 6 }}
                      >
                        remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-6 py-5" style={{ borderTop: "1px dashed #C9C4B6" }}>
              <div className="flex items-center justify-between">
                <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }} className="uppercase text-stone-500">Subtotal</p>
                <p style={{ fontFamily: "'Fraunces', serif" }} className="text-2xl text-stone-900">{fmt(subtotal)}</p>
              </div>
              <p className="text-stone-500 mt-1" style={{ fontSize: 12 }}>Archival printing, framing and handling included.</p>
              <button
                onClick={onPlaceOrder}
                className="mt-4 w-full"
                style={{
                  background: "#1C1B19",
                  color: "#FAFAF8",
                  padding: "13px 20px",
                  borderRadius: 999,
                  border: "none",
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 13,
                  letterSpacing: "0.03em",
                  cursor: "pointer",
                }}
              >
                Place order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------
   APP
--------------------------------------------------------------------- */

export default function ApertureOakShop() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [openProduct, setOpenProduct] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [orderNumber, setOrderNumber] = useState(null);

  const filteredProducts = useMemo(
    () => (activeCategory === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category_id === activeCategory)),
    [activeCategory]
  );

  const addToCart = (item) => setCartItems((prev) => [...prev, item]);
  const removeFromCart = (cartId) => setCartItems((prev) => prev.filter((i) => i.cartId !== cartId));
  const placeOrder = () => setOrderNumber(`AO-${Math.floor(1000 + Math.random() * 9000)}`);
  const openCart = () => { setOrderNumber(null); setCartOpen(true); };

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div style={{ background: "#FAFAF8", minHeight: "100vh" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
      `}</style>
      <div style={{ fontFamily: "'Inter', sans-serif" }}>
        {/* header */}
        <header className="flex items-center justify-between px-6 md:px-12 py-6" style={{ borderBottom: "1px solid #E3E0D8" }}>
          <p style={{ fontFamily: "'Fraunces', serif", fontSize: 20 }} className="text-stone-900">Aperture &amp; Oak</p>
          <nav className="hidden md:flex items-center gap-7">
            {[{ id: "all", name: "All" }, ...CATEGORIES].map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(c.id)}
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 12.5,
                  letterSpacing: "0.03em",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: activeCategory === c.id ? "#1C1B19" : "#8C8778",
                  borderBottom: activeCategory === c.id ? "1px solid #1C1B19" : "1px solid transparent",
                  paddingBottom: 3,
                }}
              >
                {c.name}
              </button>
            ))}
          </nav>
          <button onClick={openCart} style={{ background: "none", border: "none", cursor: "pointer", position: "relative" }}>
            <ShoppingBag size={21} color="#1C1B19" />
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute", top: -6, right: -8, background: "#C1443C", color: "#FAFAF8",
                  fontFamily: "'IBM Plex Mono', monospace", fontSize: 10, borderRadius: 999,
                  width: 16, height: 16, display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </header>

        {/* mobile category row */}
        <div className="flex md:hidden gap-2 px-6 py-4 overflow-x-auto" style={{ borderBottom: "1px solid #E3E0D8" }}>
          {[{ id: "all", name: "All" }, ...CATEGORIES].map((c) => (
            <Pill key={c.id} active={activeCategory === c.id} onClick={() => setActiveCategory(c.id)}>{c.name}</Pill>
          ))}
        </div>

        {/* hero */}
        <section className="grid md:grid-cols-2 gap-10 px-6 md:px-12 py-14 md:py-20 items-center">
          <div>
            <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11.5, letterSpacing: "0.1em" }} className="uppercase text-stone-500">
              Archival printing &amp; framing
            </p>
            <h1 style={{ fontFamily: "'Fraunces', serif", lineHeight: 1.05 }} className="text-4xl md:text-5xl text-stone-900 mt-4">
              Every photograph<br />deserves its frame.
            </h1>
            <p className="text-stone-600 mt-5 max-w-md leading-relaxed">
              Choose a print, a frame, or a bundle of both — every piece is made to order,
              size by size, finish by finish.
            </p>
            <button
              onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-7 inline-flex items-center gap-2"
              style={{
                fontFamily: "'IBM Plex Mono', monospace", fontSize: 13, background: "#1C1B19", color: "#FAFAF8",
                padding: "12px 20px", borderRadius: 999, border: "none", cursor: "pointer",
              }}
            >
              Browse the collection <ArrowRight size={15} />
            </button>
          </div>
          <div style={{ maxWidth: 340, margin: "0 auto" }}>
            <FrameMockup gradient="linear-gradient(135deg,#C89B6D,#3D2A1F)" frameColor="#1C1B19" matColor="#FAFAF8" size="hero" />
          </div>
        </section>

        {/* grid */}
        <section id="shop" className="px-6 md:px-12 pb-24 pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} onOpen={setOpenProduct} />
            ))}
          </div>
        </section>

        <footer className="px-6 md:px-12 py-8 flex items-center justify-between" style={{ borderTop: "1px solid #E3E0D8" }}>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }} className="text-stone-500">© Aperture &amp; Oak</p>
          <p style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 11 }} className="text-stone-500">Made to order, one at a time</p>
        </footer>
      </div>

      {openProduct && (
        <ProductDetail product={openProduct} onClose={() => setOpenProduct(null)} onAddToCart={addToCart} />
      )}
      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onPlaceOrder={placeOrder}
          orderNumber={orderNumber}
        />
      )}
    </div>
  );
}
