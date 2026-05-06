import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowLeft, CreditCard, Lock } from "lucide-react";
import { useCart, formatPrice } from "@/lib/cart";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — KV Cloths Demo" },
      { name: "description", content: "Complete your demo order securely." },
      { property: "og:title", content: "Checkout — KV Cloths Demo" },
      { property: "og:description", content: "Complete your demo order securely." },
    ],
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const { detailedItems, subtotal, clear, itemCount } = useCart();
  const [processing, setProcessing] = useState(false);
  const shipping = subtotal === 0 ? 0 : subtotal >= 200 ? 0 : 15;
  const total = subtotal + shipping;

  if (itemCount === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-semibold">Nothing to check out</h1>
        <p className="mt-2 text-muted-foreground">Your bag is empty.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
        >
          Browse products
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    window.setTimeout(() => {
      clear();
      navigate({ to: "/success" });
    }, 1100);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        to="/cart"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-smooth hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to bag
      </Link>

      <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Checkout
      </h1>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]"
      >
        <div className="space-y-8">
          {/* Contact */}
          <Section title="Contact" subtitle="We'll send a confirmation here.">
            <Field label="Email" name="email" type="email" required defaultValue="demo@noir.shop" />
          </Section>

          {/* Shipping */}
          <Section title="Shipping address">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" name="firstName" required defaultValue="Alex" />
              <Field label="Last name" name="lastName" required defaultValue="Morgan" />
              <Field label="Address" name="address" required className="sm:col-span-2" defaultValue="221B Baker Street" />
              <Field label="City" name="city" required defaultValue="London" />
              <Field label="Postal code" name="postal" required defaultValue="NW1 6XE" />
              <Field label="Country" name="country" required className="sm:col-span-2" defaultValue="United Kingdom" />
            </div>
          </Section>

          {/* Payment */}
          <Section
            title="Payment"
            subtitle="Demo only — no real card is charged."
            icon={<Lock className="h-3.5 w-3.5" />}
          >
            <div className="grid gap-4">
              <div className="relative">
                <Field
                  label="Card number"
                  name="card"
                  required
                  defaultValue="4242 4242 4242 4242"
                  inputMode="numeric"
                />
                <CreditCard className="pointer-events-none absolute right-3 top-9 h-5 w-5 text-muted-foreground" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Expiry" name="expiry" required defaultValue="12/29" />
                <Field label="CVC" name="cvc" required defaultValue="123" />
              </div>
            </div>
          </Section>
        </div>

        {/* Summary */}
        <aside className="h-fit rounded-2xl border border-border/60 bg-gradient-card p-6 shadow-elegant lg:sticky lg:top-24">
          <h2 className="font-display text-lg font-semibold">Order</h2>
          <ul className="mt-4 space-y-3">
            {detailedItems.map(({ product, quantity }) => (
              <li key={product.id} className="flex gap-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-surface">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={120}
                    height={120}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                    {quantity}
                  </span>
                </div>
                <div className="flex flex-1 items-start justify-between text-sm">
                  <span className="line-clamp-2 pr-2">{product.name}</span>
                  <span className="shrink-0 font-medium">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted-foreground">Shipping</dt>
              <dd>{shipping === 0 ? <span className="text-success">Free</span> : formatPrice(shipping)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-border pt-3">
              <dt className="text-base font-semibold">Total</dt>
              <dd className="font-display text-2xl font-semibold">{formatPrice(total)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            disabled={processing}
            className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-primary text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:scale-100"
          >
            {processing ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
                Processing…
              </>
            ) : (
              <>Pay {formatPrice(total)}</>
            )}
          </button>
          <p className="mt-3 inline-flex w-full items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
            <Lock className="h-3 w-3" /> Demo checkout · no payment captured
          </p>
        </aside>
      </form>
    </div>
  );
}

function Section({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-border/60 bg-gradient-card p-6 shadow-card">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-display text-lg font-semibold">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>}
        </div>
        {icon && (
          <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2 py-1 text-[10px] font-semibold text-success">
            {icon} SECURE
          </span>
        )}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  className = "",
  defaultValue,
  inputMode,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  className?: string;
  defaultValue?: string;
  inputMode?: "numeric" | "text";
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</span>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        inputMode={inputMode}
        className="h-11 w-full rounded-lg border border-border/60 bg-surface px-3 text-sm placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}
