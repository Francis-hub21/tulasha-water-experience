import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { CartProvider } from "@/lib/cart-context";
import { ReviewsProvider } from "@/lib/reviews-store";
import { CoinsProvider } from "@/lib/coins-context";
import { Navbar } from "@/components/tulasha/Navbar";
import { Footer } from "@/components/tulasha/Footer";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="gradient-hero flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <h1 className="font-display text-7xl text-gradient-royal">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-ocean">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          This drop hasn't reached the spring yet.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-crystal inline-flex">Return home</Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="gradient-hero flex min-h-screen items-center justify-center px-4">
      <div className="glass max-w-md rounded-3xl p-10 text-center">
        <h1 className="font-display text-2xl text-ocean">Something rippled off course</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Try again or head back to the source.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="btn-crystal"
          >
            Try again
          </button>
          <a href="/" className="btn-ghost-crystal">Go home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Tulasha Water | Clean Drinking Water Delivery & Bulk Supplier" },
      { name: "description", content: "Experience premium, naturally filtered spring water from the Aberdares. Fast bottled water delivery and bulk supply plans for homes and offices. Order today!" },
      { name: "author", content: "Tulasha" },
      { name: "theme-color", content: "#1e3a8a" },
      { property: "og:title", content: "Tulasha Water | Clean Drinking Water Delivery & Bulk Supplier" },
      { property: "og:description", content: "Experience premium, naturally filtered spring water from the Aberdares. Fast bottled water delivery and bulk supply plans for homes and offices. Order today!" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap" },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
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
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <CoinsProvider>
          <ReviewsProvider>
            <Navbar />
            <main className="min-h-screen pt-20">
              <Outlet />
            </main>
            <Footer />
            <Toaster />
          </ReviewsProvider>
        </CoinsProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}
