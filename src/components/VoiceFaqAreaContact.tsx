import { faqItems } from '../data/siteData';
import { LogoPlaceholder, Placeholder } from './Placeholder';

export function VoiceFaqAreaContact() {
  return (
    <>
      <section className="bg-[#edf9ff] px-3.5 py-8 md:px-5 md:py-11">
        <h2 className="section-title text-clean-blue">お客様の声</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            ['30代女性・\\n金沢市', '/images/customer-avatars.png', 'object-left', 'エアコンのカビやニオイが気になってお願いしました。とても丁寧に分解して洗浄してくださり、空気がスッキリしました！説明も分かりやすく安心してお任せできました。'],
            ['40代男性・\\n野々市市', '/images/customer-avatars.png', 'object-center', '換気扇の油汚れがひどく、自分では手に負えませんでした。ピカピカに仕上げていただき感動しました。作業もスムーズで、キッチンが明るくなりました。'],
            ['50代女性・\\n白山市', '/images/customer-avatars.png', 'object-right', '浴室のカビ掃除を依頼しました。細かいところまで丁寧に対応していただき、安心してお風呂に入れるようになりました。またお願いしたいです。'],
          ].map(([profile, avatar, position, body]) => (
            <article key={profile} className="min-h-0 rounded-[10px] border border-clean-border bg-white p-[18px] shadow-clean md:min-h-[298px] md:rounded-2xl md:p-5">
              <Placeholder label={avatar} className={`float-left mr-4 h-[76px] w-[76px] rounded-full ${position}`} />
              <h3 className="mb-2 whitespace-pre-line text-xl leading-snug">{profile}</h3>
              <div className="clear-both text-[22px] tracking-[1px] text-[#ffc400]">★★★★★</div>
              <p className="mt-2.5 text-[17px] font-medium leading-[1.7]">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-5 flex justify-center gap-4"><span className="h-3.5 w-3.5 rounded-full bg-clean-blue" /><span className="h-3.5 w-3.5 rounded-full bg-sky-200" /><span className="h-3.5 w-3.5 rounded-full bg-sky-200" /></div>
      </section>
      <section className="bg-[#edf9ff] p-3 md:p-5">
        <div className="rounded-[10px] border border-clean-border bg-white p-[18px] shadow-clean md:rounded-2xl md:p-6">
          <h2 className="mb-3.5 text-left text-2xl md:text-3xl"><span className="mr-3 inline-grid h-[34px] w-[34px] place-items-center rounded-full bg-clean-blue text-lg text-white md:h-[42px] md:w-[42px] md:text-[25px]">?</span>よくある質問</h2>
          {faqItems.map(([q, a]) => (
            <details key={q} open className="relative mt-2 rounded-[9px] border border-clean-border bg-white py-2.5 pl-3 pr-10 shadow-[0_4px_10px_rgba(8,92,150,.08)] md:py-3 md:pl-4 md:pr-[54px]">
              <summary className="list-none text-[15px] md:text-lg">{q}</summary>
              <p className="mt-1 text-xs font-medium leading-normal md:text-[15px]">{a}</p>
              <span className="absolute right-3.5 top-1 text-[32px] text-clean-blue md:right-5 md:top-2">+</span>
            </details>
          ))}
        </div>
        <div className="mt-2.5 grid grid-cols-1 items-center gap-[18px] rounded-[10px] border border-clean-border bg-white p-[18px] shadow-clean md:grid-cols-[42%_58%] md:rounded-2xl md:px-7 md:py-6">
          <div>
            <h2 className="mb-3.5 text-left text-2xl md:text-3xl"><span className="mr-3 inline-grid h-[34px] w-[34px] place-items-center rounded-full bg-clean-blue text-[11px] text-white md:h-[42px] md:w-[42px]"></span>対応エリア</h2>
            <p className="mb-3 text-[17px] leading-[1.7] md:text-[21px]">金沢市を中心に、野々市市・白山市・内灘町・津幡町など近隣エリアに対応しています。</p>
            <small className="text-[13px] font-medium">※上記以外の地域もお気軽にご相談ください。</small>
          </div>
          <Placeholder label="/images/area-map.png" className="h-[185px] rounded-full object-contain md:h-[230px]" />
        </div>
      </section>
      <section id="contact" className="mx-3 mb-0 mt-2.5 rounded-[10px] border border-clean-border bg-white px-3.5 py-5 text-center shadow-clean md:mx-5 md:rounded-2xl md:px-8 md:py-6">
        <h2 className="mb-[18px] text-[22px] md:text-3xl">お掃除のお悩み、まずは<span className="text-clean-blue">無料</span>でご相談ください。</h2>
        <div className="grid gap-2.5">
          <a className="contact-btn bg-gradient-to-b from-[#10c85c] to-clean-line text-white" href="#"><span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-white text-[8px] text-clean-line md:h-8 md:w-8">LINE</span>LINEで無料相談する<i>›</i></a>
          <a className="contact-btn border-2 border-clean-blue bg-white text-clean-blue" href="tel:0761234567">電話で相談する<i>›</i></a>
          <a className="contact-btn bg-gradient-to-b from-[#118ee8] to-[#006fc9] text-white" href="#price">料金表を見る<i>›</i></a>
        </div>
        <div className="mt-[18px] flex flex-col justify-around gap-3 text-sm md:flex-row md:text-[17px]"><span>○ 相談・見積もり無料</span><span>○ 追加料金なしで安心</span><span>○ 即日対応もOK</span></div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto grid w-full max-w-[945px] grid-cols-1 gap-4 border-t border-clean-border bg-white px-[18px] pt-5 md:grid-cols-[1.25fr_1fr_.95fr] md:gap-5 md:px-7 md:pt-6">
      <div>
        <div className="flex items-center gap-3"><LogoPlaceholder /><strong className="text-[21px] md:text-2xl">クリーンライフ金沢</strong></div>
        <a className="mt-2 block text-[29px] text-clean-blue md:text-[34px]" href="tel:0761234567">076-123-4567</a>
        <p className="mt-1 text-[15px]">受付時間 8:00〜20:00（年中無休）</p>
      </div>
      <nav className="grid grid-cols-2 content-start gap-x-7 gap-y-3 text-sm">
        {['サービス一覧', '料金表', 'ビフォーアフター', 'お客様の声', 'よくある質問', '会社概要'].map((item) => <a key={item} href="#top">{item}<span className="float-right text-clean-blue">›</span></a>)}
      </nav>
      <div className="rounded-[13px] border border-clean-border p-3.5 text-center">
        <h3 className="mb-1 text-xl">LINEで簡単お見積り</h3>
        <p className="mb-2.5 text-[13px] leading-normal">写真を送るだけで<br />すぐにお見積りします</p>
        <a className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg bg-gradient-to-b from-[#10c85c] to-clean-line px-3.5 text-base text-white" href="#contact"><span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-white text-[8px] text-clean-line">LINE</span>LINEで無料相談</a>
      </div>
      <div className="-mx-[18px] mt-2 bg-clean-blue px-[18px] py-2.5 text-center text-sm text-white md:col-span-3 md:-mx-7 md:px-8 md:text-left">プライバシーポリシー ｜ 特定商取引法に基づく表記 <small className="mt-1.5 block md:float-right md:mt-0">© Clean Life Kanazawa All Rights Reserved.</small></div>
    </footer>
  );
}



