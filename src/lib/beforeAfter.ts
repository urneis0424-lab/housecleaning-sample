import { fallbackBeforeAfter, type BeforeAfterItem } from '../data/siteData';

type ApiItem = {
  id?: string;
  title?: string;
  description?: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeImage?: { url?: string };
  afterImage?: { url?: string };
};

export async function getBeforeAfterItems(): Promise<BeforeAfterItem[]> {
  try {
    const response = await fetch('/api/before-after');
    if (!response.ok) return fallbackBeforeAfter;
    const data = (await response.json()) as { contents?: ApiItem[] };
    const items = data.contents?.map((item, index) => ({
      id: item.id ?? String(index),
      title: item.title ?? fallbackBeforeAfter[index]?.title ?? 'ビフォーアフター',
      description: item.description ?? fallbackBeforeAfter[index]?.description ?? '',
      beforeLabel: item.beforeImage?.url ?? item.beforeLabel ?? '画像：Before',
      afterLabel: item.afterImage?.url ?? item.afterLabel ?? '画像：After',
    }));
    return items?.length ? items : fallbackBeforeAfter;
  } catch {
    return fallbackBeforeAfter;
  }
}
