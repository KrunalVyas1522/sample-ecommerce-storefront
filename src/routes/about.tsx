import { createFileRoute, Link } from "@tanstack/react-router";
import { Sparkles, Award, Globe2, Leaf } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — KV Cloths Demo" },
      {
        name: "description",
        content:
          "KV Cloths Demo is a refined demo storefront — a portfolio piece showcasing modern e-commerce craftsmanship.",
      },
      { property: "og:title", content: "About — KV Cloths Demo" },
      {
        property: "og:description",
        content: "A refined demo storefront — built as a portfolio showcase.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-surface px-3 py-1 text-xs font-medium text-muted-foreground">
        <Sparkles className="h-3 w-3 text-primary" /> Our story
      </span>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Tech, but <span className="text-gradient-primary">refined</span>.
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
        KV Cloths Demo is a curated collection of premium tech — built around the belief that the things you
        use every day deserve to be beautiful, durable, and quietly remarkable.
      </p>

      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        <Card icon={<Award className="h-5 w-5" />} title="Crafted to last">
          We partner with manufacturers who obsess over fit, finish, and longevity.
        </Card>
        <Card icon={<Globe2 className="h-5 w-5" />} title="Globally sourced">
          Materials from Japan, Italy, and Germany — assembled with care.
        </Card>
        <Card icon={<Leaf className="h-5 w-5" />} title="Built to be repaired">
          Modular design and a parts program means your gear has a long life.
        </Card>
      </div>

      <div className="mt-16 rounded-3xl border border-border/60 bg-gradient-card p-8 shadow-elegant sm:p-12">
        <h2 className="font-display text-2xl font-semibold">A portfolio demo</h2>
        <p className="mt-3 text-muted-foreground">
          KV Cloths Demo is a fully functional demo storefront — built to showcase modern e-commerce
          craftsmanship. Browse the collection, build a cart, and walk through a complete checkout.
          No real payments are processed.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.02]"
        >
          Explore the shop
        </Link>
      </div>
    </div>
  );
}

function Card({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-gradient-card p-5 shadow-card">
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
        {icon}
      </span>
      <h3 className="mt-3 font-display text-base font-semibold">{title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{children}</p>
    </div>
  );
}
