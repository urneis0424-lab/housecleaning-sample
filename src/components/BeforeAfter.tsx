import { useEffect, useState } from 'react';
import { fallbackBeforeAfter, type BeforeAfterItem } from '../data/siteData';
import { getBeforeAfterItems } from '../lib/beforeAfter';
import { Placeholder } from './Placeholder';

export function BeforeAfter() {
  const [items, setItems] = useState<BeforeAfterItem[]>(fallbackBeforeAfter);

  useEffect(() => {
    void getBeforeAfterItems().then(setItems);
  }, []);

  return (
    <section className="bg-[#eefdff] px-3.5 py-8 md:px-5 md:py-11">
      <h2 className="section-title text-[#101820]">ビフォーアフター</h2>
      <div className="grid gap-3.5 md:px-3">
        {items.map((item) => (
          <article key={item.id} className="grid min-h-[172px] grid-cols-2 items-center gap-2.5 rounded-[10px] border border-clean-border bg-white p-3.5 shadow-clean md:grid-cols-[36%_28%_48px_28%] md:gap-2.5 md:rounded-2xl md:px-7 md:py-4">
            <div className="col-span-2 md:col-span-1">
              <h3 className="mb-2 text-[21px] font-black text-clean-blue md:mb-[18px] md:text-[26px]">{item.title}</h3>
              <p className="whitespace-pre-line text-sm font-medium leading-[1.7] md:text-xl md:leading-[1.75]">{item.description}</p>
            </div>
            <div className="relative">
              <b className="absolute left-0 top-0 z-[1] rounded-br px-2.5 py-1 text-xs text-white md:px-[18px] md:py-1.5 md:text-[19px]">Before</b>
              <Placeholder label={item.beforeLabel} className="h-[92px] w-full rounded-lg object-cover pt-7 text-[10px] md:h-[126px] md:text-[13px]" />
            </div>
            <span className="hidden h-14 w-14 place-items-center rounded-full bg-white text-5xl leading-none text-clean-blue shadow-clean md:grid">›</span>
            <div className="relative">
              <b className="absolute left-0 top-0 z-[1] rounded-br bg-clean-blue px-2.5 py-1 text-xs text-white md:px-[18px] md:py-1.5 md:text-[19px]">After</b>
              <Placeholder label={item.afterLabel} className="h-[92px] w-full rounded-lg object-cover pt-7 text-[10px] md:h-[126px] md:text-[13px]" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

