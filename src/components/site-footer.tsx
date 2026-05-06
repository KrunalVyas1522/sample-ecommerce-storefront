export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/50 bg-background/40">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <p>
            <span className="font-semibold text-foreground">KV Cloths Demo</span> — Premium tech, refined.
          </p>
          <p className="text-xs">
            Demo storefront · Mock data only · Built with React + TanStack Start
          </p>
        </div>
      </div>
    </footer>
  );
}
