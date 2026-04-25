type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
};

export default function SectionTitle({ eyebrow, title, subtitle, icon }: Props) {
  return (
    <div className="mb-5 flex flex-col gap-2.5">
      {eyebrow && (
        <span className="inline-flex w-fit items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.08em] text-primary">
          {icon && (
            <span className="flex h-4 w-4 items-center justify-center text-primary">
              {icon}
            </span>
          )}
          {eyebrow}
        </span>
      )}
      <h2 className="text-[24px] font-bold leading-[1.3] tracking-tight text-ink text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[15px] leading-relaxed text-muted text-balance">
          {subtitle}
        </p>
      )}
    </div>
  );
}
