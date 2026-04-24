type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
};

export default function SectionTitle({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="mb-4 flex flex-col gap-1.5">
      {eyebrow && (
        <span className="text-[11px] font-semibold tracking-wider text-brand-green uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="text-[19px] font-bold leading-tight text-brand-ink tracking-tight text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[13px] leading-relaxed text-brand-gray text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
