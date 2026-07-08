type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={`max-w-4xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <p className="text-eyebrow-dharma text-base font-bold uppercase tracking-[0.22em] sm:text-lg">
          {eyebrow}
        </p>
      )}
      <h2 className="text-dharma-heading font-display mt-3 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-relaxed text-yoga-earth sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
