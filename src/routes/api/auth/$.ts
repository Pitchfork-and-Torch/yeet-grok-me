import { createFileRoute } from "@tanstack/react-router";

/**
 * Better Auth catch-all. Serves `/api/auth/*`. The provider still redirects
 * to `/api/auth/oauth2/callback/:providerId`; the auth plugin forwards that
 * request to the 1.7 handler at `/api/auth/callback/:providerId`.
 *
 * The handler is imported inside the server methods so the Postgres driver
 * stays out of the browser bundle.
 */
async function handleAuthRequest(request: Request): Promise<Response> {
  const { auth } = await import("@/lib/auth/server");
  return auth.handler(request);
}

export const Route = createFileRoute("/api/auth/$")({
  server: {
    handlers: {
      GET: ({ request }) => handleAuthRequest(request),
      POST: ({ request }) => handleAuthRequest(request),
    },
  },
});
