import { serviceItems } from '../data/siteData';
import { Placeholder } from './Placeholder';

export function Services() {
  return (
    <section id="service" className="bg-gradient-to-b from-[#edf9ff] to-[#f7fcff] px-3.5 py-8 md:px-5 md:py-11">
      <h2 className="section-title text-clean-deep">サービスメニュー</h2>
      <p className="mb-7 mt-[-6px] text-center text-base font-medium leading-relaxed md:text-[22px]">ご家庭のお掃除を、プロの技術で丁寧にサポートします。</p>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
        {serviceItems.map((item) => (
          <article key={item.title} className="relative grid min-h-[140px] grid-cols-[104px_1fr] items-center gap-3 rounded-[10px] border border-clean-border bg-white p-3 pr-9 shadow-clean md:min-h-48 md:grid-cols-[160px_1fr] md:gap-[18px] md:rounded-2xl md:p-3.5 md:pr-10">
            <Placeholder label={item.imageLabel} className="h-[104px] w-[104px] rounded-lg object-cover text-[10px] md:h-[156px] md:w-40 md:text-[13px]" />
            <div>
              <h3 className="whitespace-pre-line text-[19px] font-black leading-snug text-clean-deep md:text-[25px]">{item.title}</h3>
              <p className="mt-1.5 text-[13px] font-medium leading-[1.55] md:mt-2.5 md:text-[17px] md:leading-[1.65]">{item.description}</p>
            </div>
            <i className="card-arrow">›</i>
          </article>
        ))}
      </div>
    </section>
  );
}



