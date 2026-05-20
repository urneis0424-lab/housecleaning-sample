import { flowItems, reasons } from '../data/siteData';

export function ReasonsAndFlow() {
  return (
    <>
      <section className="bg-clean-pale px-3.5 py-8 md:px-5 md:py-11">
        <h2 className="section-title text-[#101820]">選ばれる理由</h2>
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3">
          {reasons.map(([icon, title, text]) => (
            <article key={title} className="min-h-[138px] rounded-[10px] border border-clean-border bg-white px-2 py-3.5 text-center shadow-clean md:min-h-[156px] md:rounded-2xl md:px-4 md:py-[18px]">
              {icon === 'LINE' && <span className="mx-auto mb-2.5 grid h-[42px] w-[42px] place-items-center rounded-full bg-clean-line text-[13px] text-white md:h-14 md:w-14">LINE</span>}
              <h3 className="mb-2.5 text-base font-black text-clean-blue md:text-xl">{title}</h3>
              <p className="text-xs font-medium leading-[1.55] md:text-[15px] md:leading-[1.65]">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="bg-clean-pale px-3.5 py-6 md:px-5 md:pb-11">
        <h2 className="section-title text-[#101820]">作業の流れ</h2>
        <ol className="grid gap-0.5 md:px-2">
          {flowItems.map(([num, title, text]) => (
            <li key={num} className="grid min-h-[68px] grid-cols-[34px_1fr_18px] items-center gap-2 rounded-lg border border-clean-border bg-white px-2.5 py-2 shadow-[0_5px_12px_rgba(8,92,150,.08)] md:min-h-[74px] md:grid-cols-[46px_230px_1fr_28px] md:gap-3.5 md:px-[18px] md:py-2.5">
              <b className="grid h-8 w-8 place-items-center rounded-full bg-clean-blue text-lg text-white md:h-[38px] md:w-[38px] md:text-[23px]">{num}</b>
              <h3 className="text-base font-black text-clean-blue md:text-[21px]">{title}</h3>
              <p className="col-start-2 text-xs font-medium leading-normal md:col-start-auto md:text-base">{text}</p>
              <i className="text-2xl not-italic text-clean-blue md:text-[34px]">›</i>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}



