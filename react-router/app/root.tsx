import {
  isRouteErrorResponse,
  Link,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./app.css";

export const links: Route.LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <div>
      <nav // 1.添加导航信息
        style={{
          padding: "20px",
          backgroundColor: "#f0f0f0",
          marginBottom: "20px",
        }}
      >
        <Link
          to="/"
          style={{
            marginRight: "20px",
            textDecoration: "none",
            color: "#007bff",
          }}
        >
          首页
        </Link>
        <Link
          to="/about"
          style={{
            marginRight: "20px",
            textDecoration: "none",
            color: "#007bff",
          }}
        >
          关于我们啊
        </Link>
        <Link
          to="/more"
          style={{
            marginRight: "20px",
            textDecoration: "none",
            color: "#007bff",
          }}
        >
          更多信息
        </Link>

        <Link
          to="/useCallback"
          style={{
            marginRight: "20px",
            textDecoration: "none",
            color: "#007bff",
          }}
        >
          useCallback
        </Link>
        <Link
          to="/useContext"
          style={{
            marginRight: "20px",
            textDecoration: "none",
            color: "#007bff",
          }}
        >
          useContext
        </Link>
        <Link
          to="/useEffect"
          style={{
            marginRight: "20px",
            textDecoration: "none",
            color: "#007bff",
          }}
        >
          useEffect
        </Link>
      </nav>
      <Outlet />
    </div>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
