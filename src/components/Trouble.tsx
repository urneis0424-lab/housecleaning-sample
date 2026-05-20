import { troubleItems } from '../data/siteData';
import { Placeholder } from './Placeholder';

export function Trouble() {
  return (
    <section className="bg-clean-pale px-3.5 py-8 md:px-5 md:py-11">
      <h2 className="section-title text-[#101820]">こんな<span className="text-clean-blue">お悩み</span>ありませんか？</h2>
      <div className="mx-auto grid max-w-[780px] grid-cols-2 gap-3 md:gap-x-9 md:gap-y-[18px]">
        {troubleItems.map(([image, text]) => (
          <article key={text} className="min-h-[164px] rounded-[10px] border border-clean-border bg-white p-2.5 pb-3.5 text-center shadow-clean md:min-h-[216px] md:rounded-2xl md:px-6 md:pb-5">
            <Placeholder label={image} className="mb-2.5 h-[82px] w-full rounded-lg object-contain text-[11px] md:h-[118px] md:text-[15px]" />
            <p className="whitespace-pre-line text-sm leading-[1.45] md:text-[22px]">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

