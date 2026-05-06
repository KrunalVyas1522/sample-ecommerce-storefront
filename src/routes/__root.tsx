import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { CartProvider } from "@/lib/cart";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition-smooth hover:scale-[1.02]"
          >
            Back to shop
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "KV Cloths Demo — Premium Tech Storefront" },
      {
        name: "description",
        content:
          "KV Cloths Demo is a refined demo storefront for premium audio, wearables, photography, and more. Built as a portfolio showcase.",
      },
      { name: "author", content: "KV Cloths Demo" },
      { property: "og:title", content: "KV Cloths Demo — Premium Tech Storefront" },
      {
        property: "og:description",
        content: "Refined premium tech, beautifully presented. A portfolio demo storefront.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "KV Cloths Demo — Premium Tech Storefront" },
      { name: "description", content: "Sample demo store-front of an e-commerce application created." },
      { property: "og:description", content: "Sample demo store-front of an e-commerce application created." },
      { name: "twitter:description", content: "Sample demo store-front of an e-commerce application created." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/12ec0b65-4ab3-42c0-a5e3-840f8dd68e32/id-preview-34831800--5dfd1ea6-cc67-484f-9b89-9f79fb96d170.lovable.app-1776513493630.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/12ec0b65-4ab3-42c0-a5e3-840f8dd68e32/id-preview-34831800--5dfd1ea6-cc67-484f-9b89-9f79fb96d170.lovable.app-1776513493630.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <SiteHeader />
        <main className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </CartProvider>
  );
}
