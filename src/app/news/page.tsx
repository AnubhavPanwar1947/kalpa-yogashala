import { PageHero } from "@/components/ui/PageHero";
import { formatNewsDate, newsItems } from "@/lib/site-data";

export const metadata = {
  title: "News",
};

export default function NewsPage() {
  return (
    <div>
      <PageHero
        eyebrow="News"
        title="From the shala & our community"
        description="Events, seva drives, new batches, and moments from Kalpa Yogshala."
      />

      <section className="bg-wash-eyebrow py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {newsItems.map((item) => (
              <article
                key={item.slug}
                className="card-sacred rounded-3xl border border-yoga-sand bg-parchment p-7 shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-eyebrow-dharma">
                  {item.category}
                  <span className="mx-2 text-yoga-slate">·</span>
                  {formatNewsDate(item.date)}
                </p>
                <h2 className="font-display mt-3 text-2xl font-semibold text-dharma-heading">
                  {item.title}
                </h2>
                <p className="mt-3 leading-relaxed text-yoga-slate">{item.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
