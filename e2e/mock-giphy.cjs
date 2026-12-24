// Loaded into the Next server during e2e runs: answers Giphy API calls locally.
const realFetch = globalThis.fetch;

globalThis.fetch = (input, ...rest) =>
  String(input?.url ?? input).includes('api.giphy.com')
    ? Promise.resolve(
        new Response(
          JSON.stringify({ data: { images: { original: { url: 'https://media.giphy.com/e2e.gif' } } } }),
        ),
      )
    : realFetch(input, ...rest);
