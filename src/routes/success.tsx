import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Sparkles } from "lucide-react";

export const Route = createFileRoute("/success")({
  head: () => ({
    meta: [
      { title: "Order Confirmed — KV Cloths Demo" },
      { name: "description", content: "Thank you for your demo order." },
      { property: "og:title", content: "Order Confirmed — KV Cloths Demo" },
    ],
  }),
  component: SuccessPage,
});

function SuccessPage() {
  const orderId = `NOIR-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="relative">
        <div className="absolute inset-0 -z-10 rounded-full bg-gradient-primary opacity-25 blur-2xl" />
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-primary shadow-glow">
          <CheckCircle2 className="h-10 w-10 text-primary-foreground" strokeWidth={2.5} />
        </div>
      </div>

      <h1 className="mt-8 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
        Order confirmed
      </h1>
      <p className="mt-3 max-w-md text-base text-muted-foreground">
        Thank you for your demo purchase. A confirmation has been sent to your email.
      </p>

      <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface px-4 py-2 text-sm">
        <Sparkles className="h-4 w-4 text-primary" />
        <span className="text-muted-foreground">Order number</span>
        <span className="font-mono font-semibold">{orderId}</span>
      </div>

      <Link
        to="/"
        className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.02]"
      >
        Continue shopping
      </Link>
    </div>
  );
}
