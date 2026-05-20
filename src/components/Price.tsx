import { planItems, priceItems } from '../data/siteData';

export function Price() {
  return (
    <section id="price" className="bg-gradient-to-b from-[#edf9ff] to-[#f7fcff] px-3.5 py-8 md:px-5 md:py-11">
      <h2 className="section-title text-clean-deep">料金・人気プラン</h2>
      <div className="mb-[18px] grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3.5">
        {priceItems.map(([title, price]) => (
          <article key={title} className="price-card min-h-[150px] md:min-h-44">
            <p className="mb-3.5 whitespace-pre-line text-[17px] leading-snug md:text-[22px]">{title}</p>
            <strong className="block text-[28px] leading-none text-[#0873ca] md:text-[39px]">{price}<small className="text-lg text-[#0873ca]">円〜</small></strong>
            <i className="card-arrow">›</i>
          </article>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {planItems.map((item) => (
          <article key={item.title} className={`price-card grid min-h-[190px] content-center md:min-h-[250px] ${item.popular ? 'border-2 border-[#f0b223] bg-[#fffdf4]' : ''}`}>
            {item.popular && <em className="absolute left-1/2 top-[-18px] min-w-[150px] -translate-x-1/2 rounded-full bg-clean-blue px-5 py-[7px] text-[17px] not-italic text-white">人気No.1</em>}
            <p className="mb-3 whitespace-pre-line text-[22px] leading-snug">{item.title}</p>
            {item.caption && <small className="mb-3 block whitespace-pre-line text-[15px] font-medium leading-normal">{item.caption}</small>}
            <strong className="block text-[31px] leading-none text-[#0873ca] md:text-[39px]">{item.price}<small className="text-lg text-[#0873ca]">円〜</small></strong>
            <i className="card-arrow">›</i>
          </article>
        ))}
      </div>
      <p className="mt-[18px] text-center text-base font-medium text-[#565656]">※汚れの状態や広さにより料金が変動する場合があります。まずは無料でお見積りいたします。</p>
    </section>
  );
}



