import { test as base, expect } from '@playwright/test';

// Third-party requests are blocked so results do not depend on the network.
// Every test also fails on an uncaught error in the page.
const test = base.extend({
  page: async ({ page }, runTest) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.route((url) => url.hostname !== 'localhost', (route) => route.abort());
    await runTest(page);
    expect(errors).toEqual([]);
  },
});

test('home shows a GIF', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByAltText('Random GIF from Giphy')).toHaveAttribute('src', 'https://media.giphy.com/e2e.gif');
});

test('random GIF API', async ({ request }) => {
  const json = await request.get('/api/random-gif');
  expect(await json.json()).toMatchObject({ url: 'https://media.giphy.com/e2e.gif' });

  const image = await request.get('/api/random-gif/image', { maxRedirects: 0 });
  expect(image.status()).toBe(307);
  expect(image.headers().location).toBe('https://media.giphy.com/e2e.gif');
});
