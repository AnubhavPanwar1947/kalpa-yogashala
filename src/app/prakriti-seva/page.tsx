import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { institute, prakritiSeva } from "@/lib/site-data";

export const metadata = {
  title: "Prakriti Seva",
};

export default function PrakritiSevaPage() {
  return (
    <div>
      <PageHero
        eyebrow={prakritiSeva.eyebrow}
        title={prakritiSeva.title}
        description={prakritiSeva.description}
      />

      <section className="bg-wash-heading py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our initiatives"
            title="Seva beyond the mat"
            description="Yoga teaches ahimsa — non-harm. Prakriti Seva is how we live that teaching in our neighbourhood."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {prakritiSeva.initiatives.map((item) => (
              <article
                key={item.title}
                className="card-sacred rounded-3xl border border-yoga-sage/25 bg-parchment p-7 shadow-sm"
              >
                <h2 className="font-display text-xl font-semibold text-yoga-forest">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-yoga-slate">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-wash-eyebrow px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-2xl font-bold text-dharma-heading">
            Join our next seva drive
          </h2>
          <p className="mt-4 text-yoga-earth">
            Students, neighbours, and volunteers are welcome. Reach out to {institute.name}{" "}
            and we will share upcoming clean-up and plantation dates.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-yoga-vermillion px-7 py-3 text-sm font-bold text-white hover:bg-yoga-maroon"
          >
            Volunteer with us
          </Link>
        </div>
      </section>
    </div>
  );
}
