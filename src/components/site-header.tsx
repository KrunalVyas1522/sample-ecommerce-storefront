import { Link } from "@tanstack/react-router";
import { ShoppingBag, Sparkles } from "lucide-react";
import { useCart } from "@/lib/cart";

export function SiteHeader() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-primary shadow-glow transition-smooth group-hover:scale-105">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight">
            KV Cloths Demo<span className="text-primary">.</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            to="/"
            className="text-sm text-muted-foreground transition-smooth hover:text-foreground"
            activeOptions={{ exact: true }}
            activeProps={{ className: "text-foreground" }}
          >
            Shop
          </Link>
          <Link
            to="/about"
            className="text-sm text-muted-foreground transition-smooth hover:text-foreground"
            activeProps={{ className: "text-foreground" }}
          >
            About
          </Link>
        </nav>

        <Link
          to="/cart"
          className="group relative inline-flex h-10 items-center gap-2 rounded-full border border-border/60 bg-surface px-4 text-sm font-medium transition-smooth hover:border-primary/40 hover:bg-surface-elevated"
        >
          <ShoppingBag className="h-4 w-4" />
          <span className="hidden sm:inline">Cart</span>
          {itemCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">
              {itemCount}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
