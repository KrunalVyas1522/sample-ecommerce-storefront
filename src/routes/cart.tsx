import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart, formatPrice } from "@/lib/cart";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart — KV Cloths Demo" },
      { name: "description", content: "Review the items in your shopping bag." },
      { property: "og:title", content: "Your Cart — KV Cloths Demo" },
      { property: "og:description", content: "Review the items in your shopping bag." },
    ],
  }),
  component: CartPage,
});

function CartPage() {
  const { detailedItems, subtotal, setQuantity, remove, itemCount } = useCart();
  const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-smooth hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Continue shopping
      </Link>

      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Your bag
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {itemCount === 0 ? "It's empty for now." : `${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      </p>

      {detailedItems.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-border bg-surface/40 p-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-surface-elevated">
            <ShoppingBag className="h-6 w-6 text-muted-foreground" />
          </div>
          <h2 className="mt-4 font-display text-xl font-semibold">Your bag is empty</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Discover something you'll love in our collection.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.02]"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          {/* Items */}
          <ul className="space-y-3">
            {detailedItems.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="flex gap-4 rounded-2xl border border-border/60 bg-gradient-card p-4 shadow-card"
              >
                <Link
                  to="/product/$slug"
                  params={{ slug: product.slug }}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    width={200}
                    height={200}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        to="/product/$slug"
                        params={{ slug: product.slug }}
                        className="font-display text-base font-semibold transition-smooth hover:text-primary"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{formatPrice(product.price * quantity)}</p>
                      {quantity > 1 && (
                        <p className="text-xs text-muted-foreground">
                          {formatPrice(product.price)} each
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-3">
                    <div className="inline-flex items-center rounded-full border border-border/60 bg-surface">
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-smooth hover:text-foreground"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="w-7 text-center text-sm font-semibold">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(product.id, quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center text-muted-foreground transition-smooth hover:text-foreground"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => remove(product.id)}
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-smooth hover:text-destructive"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Summary */}
          <aside className="h-fit rounded-2xl border border-border/60 bg-gradient-card p-6 shadow-elegant lg:sticky lg:top-24">
            <h2 className="font-display text-lg font-semibold">Order summary</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd>{shipping === 0 ? <span className="text-success">Free</span> : formatPrice(shipping)}</dd>
              </div>
              {subtotal > 0 && subtotal < 200 && (
                <p className="rounded-lg bg-surface px-3 py-2 text-xs text-muted-foreground">
                  Add {formatPrice(200 - subtotal)} more for free shipping.
                </p>
              )}
              <div className="border-t border-border pt-3">
                <div className="flex items-baseline justify-between">
                  <dt className="text-base font-semibold">Total</dt>
                  <dd className="font-display text-2xl font-semibold">{formatPrice(total)}</dd>
                </div>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="mt-6 flex h-12 w-full items-center justify-center rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.01]"
            >
              Checkout
            </Link>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Demo only · No real payment is processed.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
