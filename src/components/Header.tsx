import { LogoPlaceholder } from './Placeholder';

export function Header() {
  return (
    <header className="sticky top-0 z-20 mx-auto flex h-[74px] w-full max-w-[945px] items-center gap-[9px] border-b border-sky-100 bg-white px-3.5 py-2.5 shadow-[0_2px_12px_rgba(0,70,120,.08)] md:h-[120px] md:gap-5 md:px-11 md:py-5">
      <a href="#top" className="flex min-w-0 flex-1 items-center gap-2 whitespace-nowrap text-[19px] font-black md:gap-3.5 md:text-[31px]">
        <LogoPlaceholder />
        <span>クリーンライフ金沢</span>
      </a>
      <a href="#contact" className="inline-flex min-h-[46px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] bg-gradient-to-b from-[#10c85c] to-clean-line px-2.5 text-[13px] font-black text-white shadow-[0_8px_16px_rgba(0,154,66,.22)] md:min-h-[78px] md:gap-2.5 md:rounded-[17px] md:px-8 md:text-[29px]">
        <span className="grid h-[26px] w-[26px] place-items-center rounded-full bg-white text-[8px] text-clean-line md:h-11 md:w-11 md:text-xs">LINE</span>
        LINEで無料相談
      </a>
      <button className="w-11 border-0 bg-transparent p-0 text-clean-blue md:w-[74px]" aria-label="メニュー">
        <i className="my-[5px] block h-[3px] rounded-full bg-clean-blue md:my-[9px] md:h-[5px]" />
        <i className="my-[5px] block h-[3px] rounded-full bg-clean-blue md:my-[9px] md:h-[5px]" />
        <i className="my-[5px] block h-[3px] rounded-full bg-clean-blue md:my-[9px] md:h-[5px]" />
        <small className="block text-[11px] md:text-[19px]">メニュー</small>
      </button>
    </header>
  );
}
