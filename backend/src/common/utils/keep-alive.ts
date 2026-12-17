import { waitUntil } from '@vercel/functions';

/**
 * Vercel freezes a function once the response is sent. This keeps it running
 * until the background work settles. A no-op on a normal long-running server.
 */
export function keepAlive(work: Promise<unknown>): void {
    if (process.env.VERCEL) waitUntil(work);
}
