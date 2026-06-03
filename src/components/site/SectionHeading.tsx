type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, subtitle, align = "left" }: Props) {
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col ${alignment} gap-4 max-w-3xl`}>
      {eyebrow && <span className="eyebrow text-gold-deep">{eyebrow}</span>}
      <h2 className="font-serif text-3xl md:text-5xl text-ink leading-[1.05] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="text-ink/65 text-base md:text-lg leading-relaxed text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  );
}