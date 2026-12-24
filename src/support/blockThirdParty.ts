import type { BrowserContext } from '@playwright/test';

// los anuncios tapan botones
export async function blockThirdParty(context: BrowserContext, baseURL: string) {
  const { hostname } = new URL(baseURL);
  await context.route(
    (url) => url.protocol.startsWith('http') && url.hostname !== hostname,
    (route) => route.abort(),
  );
}
