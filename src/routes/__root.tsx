import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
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
      { title: "SOMOS BARBER — Barbería en Avellaneda" },
      { name: "description", content: "Barbería SOMOS BARBER en Avellaneda. Cortes de estilo europeo, arreglo de barba y afeitado clásico. Reservá tu turno online." },
      { name: "author", content: "SOMOS BARBER" },
      { property: "og:title", content: "SOMOS BARBER — Barbería en Avellaneda" },
      { property: "og:description", content: "Barbería SOMOS BARBER en Avellaneda. Cortes de estilo europeo, arreglo de barba y afeitado clásico. Reservá tu turno online." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@ScokieStudio" },
      { name: "twitter:title", content: "SOMOS BARBER — Barbería en Avellaneda" },
      { name: "twitter:description", content: "Barbería SOMOS BARBER en Avellaneda. Cortes de estilo europeo, arreglo de barba y afeitado clásico. Reservá tu turno online." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/0Jtg2lOgnSR5MQAehZfElkGjmEg2/social-images/social-1776796926697-Screenshot_2026-04-21_at_15.38.41.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/0Jtg2lOgnSR5MQAehZfElkGjmEg2/social-images/social-1776796926697-Screenshot_2026-04-21_at_15.38.41.webp" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Playfair+Display:wght@400;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  return (
    <>
      <Outlet />
      <Scripts />
    </>
  );
}
