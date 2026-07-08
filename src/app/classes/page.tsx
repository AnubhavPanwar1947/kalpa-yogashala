import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { classes, institute } from "@/lib/site-data";

export const metadata = {
  title: "Classes",
};

export default function ClassesPage() {
  return (
    <div>
      <PageHero
        eyebrow="Classes"
        title="Classes & schedule"
        description={`Regular batches at ${institute.name} in Saraswati Vihar — Ashtanga, Hatha, beginners, and corporate yoga.`}
      />

      <section className="bg-wash-heading py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Weekly batches"
            title="Find your rhythm"
            description="Ashtanga, Hatha, beginners, and corporate sessions — call for exact morning and evening timings."
            align="center"
          />
          <div className="mt-12 space-y-5">
            {classes.map((item) => (
              <article
                key={item.title}
                className="card-sacred rounded-3xl border border-yoga-sand bg-parchment p-7 shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h2 className="font-display text-2xl font-semibold text-dharma-heading">
                    {item.title}
                  </h2>
                  <span className="text-sm font-bold uppercase tracking-wider text-eyebrow-dharma">
                    {item.time}
                  </span>
                </div>
                <p className="mt-4 leading-relaxed text-yoga-slate">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
