import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="serif-display text-7xl">404</h1>
        <p className="tag mt-4">SIGNAL LOST</p>
        <Link to="/" className="tag bracket mt-6 inline-block hover:text-foreground">RETURN HOME</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="serif-display text-3xl">Page didn't load</h1>
        <p className="tag mt-4 text-muted-foreground">{error.message}</p>
        <button
          onClick={() => { router.invalidate(); reset(); }}
          className="tag bracket mt-6 hover:text-foreground"
        >RETRY</button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Harikrishna - Graphic Designer & Video Editor" },
      { name: "description", content: "Portfolio of Harikrishna - graphic designer and video editor with 5+ years of experience in brand, social, and motion." },
      { property: "og:title", content: "Harikrishna - Graphic Designer & Video Editor" },
      { property: "og:description", content: "Portfolio of Harikrishna - graphic designer and video editor with 5+ years of experience in brand, social, and motion." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "Harikrishna - Graphic Designer & Video Editor" },
      { name: "twitter:description", content: "Portfolio of Harikrishna - graphic designer and video editor with 5+ years of experience in brand, social, and motion." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eb174df7-f4d1-4523-8448-aad283dac9c0/id-preview-0c90474d--03df0e01-3e8b-4bac-a4c0-7b9f5ba68595.lovable.app-1778655688248.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/eb174df7-f4d1-4523-8448-aad283dac9c0/id-preview-0c90474d--03df0e01-3e8b-4bac-a4c0-7b9f5ba68595.lovable.app-1778655688248.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@300;400;500&family=Poppins:wght@300;400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'light';document.documentElement.classList.toggle('dark',t==='dark');}catch(e){}})();`,
          }}
        />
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
      <Outlet />
    </QueryClientProvider>
  );
}
