import { Placeholder } from './Placeholder';

function Button({ kind, children }: { kind: 'line' | 'blue' | 'white'; children: React.ReactNode }) {
  const styles = {
    line: 'bg-gradient-to-b from-[#10c85c] to-clean-line text-white',
    blue: 'bg-gradient-to-b from-[#118ee8] to-[#006fc9] text-white',
    white: 'border-[3px] border-clean-blue bg-white text-clean-blue',
  }[kind];

  return (
    <a href={kind === 'blue' ? '#price' : '#contact'} className={`relative flex min-h-[58px] items-center justify-center gap-2.5 rounded-[10px] text-[23px] font-black md:min-h-20 md:gap-[18px] md:rounded-[13px] md:text-[32px] ${styles}`}>
      {children}
      {kind !== 'white' && <i className="absolute right-4 top-1/2 -translate-y-1/2 text-[34px] not-italic leading-none md:right-6 md:text-[46px]">›</i>}
    </a>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative grid min-h-[760px] grid-cols-1 overflow-hidden bg-white pb-4 md:min-h-[765px] md:grid-cols-[64%_36%] md:bg-[linear-gradient(90deg,#fff_0_57%,rgba(255,255,255,.70)_71%,rgba(255,255,255,0)_100%)] md:pb-0">
      <div className="relative z-[2] px-3.5 pt-8 md:py-[58px] md:pl-11 md:pr-0">
        <h1 className="font-mincho text-[34px] font-black leading-[1.55] text-[#092c55] md:text-[54px] md:leading-[1.62]">
          プロの<span className="text-[#088add]">清掃</span>で、<br />暮らしをもっと<span className="text-[#088add]">心地よく。</span>
        </h1>
        <div className="mb-5 mt-2 h-[18px] w-[70%] rounded-b-[50%] border-b-[3px] border-dotted border-[#29a6e9] md:mb-6 md:h-6 md:w-[520px]" />
        <p className="mb-6 text-[17px] leading-[1.75] md:text-[25px]">エアコン・キッチン・浴室・トイレまで。<br />金沢市を中心に、地域密着で丁寧に対応します。</p>
        <div className="mb-5 grid w-full grid-cols-3 gap-2 md:w-[560px] md:gap-3">
          {['見積もり\n無料', '最短\n即日対応', '追加料金\nなし'].map((text) => (
            <div key={text} className="grid min-h-[78px] place-items-center rounded-[10px] border border-clean-border bg-white p-2 text-center shadow-clean md:min-h-[104px] md:rounded-2xl md:p-3.5">
              <b className="whitespace-pre-line text-[15px] leading-snug md:text-[22px]">{text}</b>
            </div>
          ))}
        </div>
        <div className="grid w-full gap-2.5 md:w-[602px]">
          <Button kind="line"><span className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white text-[9px] text-clean-line md:h-11 md:w-11 md:text-xs">LINE</span>LINEで無料相談</Button>
          <Button kind="blue">料金を見る</Button>
          <Button kind="white">電話で相談</Button>
        </div>
      </div>
      <Placeholder label="/images/hero-staff.png" className="absolute right-[-46px] top-[108px] z-[1] h-[430px] w-[58%] rounded-none border-0 object-contain object-bottom max-[430px]:right-[-72px] max-[430px]:w-[72%] md:right-0 md:top-0 md:h-[645px] md:w-[430px]" />
      <div className="absolute bottom-5 right-4 z-[3] grid h-[130px] w-[130px] place-items-center rounded-full border-8 border-[#d7f2ff] bg-white p-3 text-center text-sm font-black leading-[1.55] text-clean-blue shadow-clean md:bottom-9 md:right-8 md:h-[206px] md:w-[206px] md:border-[12px] md:p-6 md:text-[23px]">
        金沢市・野々市市・<br />白山市対応
      </div>
    </section>
  );
}



