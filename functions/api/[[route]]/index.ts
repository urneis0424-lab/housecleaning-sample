import { Hono } from 'hono';
import { handle } from 'hono/cloudflare-pages';

type Bindings = {
  MICROCMS_SERVICE_DOMAIN?: string;
  MICROCMS_API_KEY?: string;
  MICROCMS_BEFORE_AFTER_ENDPOINT?: string;
};

const app = new Hono<{ Bindings: Bindings }>().basePath('/api');

const fallback = [
  { id: 'bath', title: '浴室の水アカ・カビ', description: '頑固な水アカやカビも、\nスッキリきれいに。', beforeLabel: '画像：浴室清掃前', afterLabel: '画像：浴室清掃後' },
  { id: 'hood', title: '換気扇の油汚れ', description: 'ベタつく油汚れも分解洗浄で、\nピカピカに。', beforeLabel: '画像：換気扇清掃前', afterLabel: '画像：換気扇清掃後' },
  { id: 'aircon', title: 'エアコン内部洗浄', description: '内部のカビやホコリを徹底洗浄し、\n爽やかな空気に。', beforeLabel: '画像：エアコン清掃前', afterLabel: '画像：エアコン清掃後' },
];

app.get('/before-after', async (c) => {
  const domain = c.env.MICROCMS_SERVICE_DOMAIN;
  const apiKey = c.env.MICROCMS_API_KEY;
  const endpoint = c.env.MICROCMS_BEFORE_AFTER_ENDPOINT || 'before-after';

  if (!domain || !apiKey) {
    return c.json({ contents: fallback, source: 'fallback' });
  }

  const response = await fetch(`https://${domain}.microcms.io/api/v1/${endpoint}?orders=sortOrder,-publishedAt`, {
    headers: { 'X-MICROCMS-API-KEY': apiKey },
  });

  if (!response.ok) {
    return c.json({ contents: fallback, source: 'fallback' }, 502);
  }

  return c.json(await response.json());
});

export const onRequest = handle(app);
