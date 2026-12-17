// Prefer explicit env; fall back to local backend, then production API.
// Using window.location.origin caused ws://localhost:5173 attempts in dev (frontend port).
export const BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.PROD ? window.location.origin : 'http://localhost:3000');

// The API on Vercel (same origin) cannot hold WebSocket connections.
export const REALTIME_ENABLED =
    !import.meta.env.PROD || Boolean(import.meta.env.VITE_API_BASE_URL);
