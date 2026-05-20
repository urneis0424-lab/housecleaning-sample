type PlaceholderProps = {
  label: string;
  className?: string;
};

export function Placeholder({ label, className = '' }: PlaceholderProps) {
  const isImageUrl = label.startsWith('http') || label.startsWith('/');

  if (isImageUrl) {
    return <img className={`block object-cover ${className}`} src={label} alt="" loading="lazy" />;
  }

  return (
    <div className={`grid place-items-center border-2 border-dashed border-sky-300 bg-[repeating-linear-gradient(-45deg,#f7fcff_0_10px,#edf8ff_10px_20px)] text-center font-black leading-snug text-clean-blue ${className}`}>
      {label}
    </div>
  );
}

export function LogoPlaceholder() {
  return <img className="h-11 w-11 rounded-lg object-contain md:h-[66px] md:w-[66px]" src="/images/logo.png" alt="クリーンライフ金沢 ロゴ" />;
}

export function IconPlaceholder({ className = '' }: Partial<PlaceholderProps>) {
  return (
    <span aria-hidden="true" className={`grid h-9 w-9 place-items-center rounded-md border-2 border-clean-blue text-clean-blue md:h-[54px] md:w-[54px] md:rounded-[10px] ${className}`}>
      <span className="h-3 w-3 rounded-full bg-current md:h-4 md:w-4" />
    </span>
  );
}
