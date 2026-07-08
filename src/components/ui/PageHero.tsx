import type { ReactNode } from "react";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="bg-wash-dharma px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-base font-bold uppercase tracking-[0.22em] text-eyebrow-dharma">
          {eyebrow}
        </p>
        <h1 className="font-display mt-4 text-4xl font-bold text-dharma-heading sm:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-yoga-earth">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}
