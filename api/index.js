// Vercel entry point: serves the NestJS app in ../backend (compiled to dist/).
import factory from '../backend/dist/app.factory.js';

let serverPromise;

async function createServer() {
    const app = await factory.createApp();
    await app.init();
    return app.getHttpAdapter().getInstance();
}

export default async function handler(req, res) {
    // Reuse the app (and its MongoDB connection) across warm invocations.
    serverPromise ??= createServer().catch((error) => {
        serverPromise = undefined;
        throw error;
    });
    const server = await serverPromise;
    server(req, res);
}
