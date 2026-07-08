import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  classes,
  formatNewsDate,
  highlights,
  institute,
  newsItems,
  philosophy,
  prakritiSeva,
  stats,
  teachings,
  testimonials,
  trustBadges,
} from "@/lib/site-data";

export default function Home() {
  const whatsappNumber = institute.whatsapp.replace(/\D/g, "");
  const whatsappHref = whatsappNumber && !whatsappNumber.includes("X")
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Namaste — I'd like to enquire about a trial class at Kalpa Yogashala.")}`
    : "/contact";

  return (
    <>
      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-wash-dharma py-20 lg:py-28">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-yoga-lotus-deep/30 bg-yoga-mist/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.22em] text-dharma-heading backdrop-blur-sm">
              <span className="text-sacred-hindu">ॐ</span>
              <span className="text-yoga-slate">·</span>
              <span className="text-sacred-buddhist">☸</span>
              <span className="text-yoga-slate">·</span>
              Shanti · Shanti · Shanti
            </span>
            <p className="mt-5 inline-flex flex-col items-center gap-1 sm:flex-row sm:gap-3">
              <span className="rounded-full border border-yoga-saffron/30 bg-yoga-mist/70 px-4 py-1.5 font-display text-lg font-semibold italic text-yoga-text-hindu backdrop-blur-sm sm:text-xl">
                {institute.heroTagline}
              </span>
              <span className="text-sm font-medium text-yoga-earth">
                {institute.heroTaglineSub}
              </span>
            </p>
            <h1 className="font-display mt-6 text-4xl font-bold leading-[1.1] tracking-tight text-dharma-heading sm:text-5xl lg:text-6xl">
              {institute.heroHeadline}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-yoga-earth">
              {institute.heroSubline}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="rounded-full bg-yoga-vermillion px-7 py-3.5 text-sm font-bold tracking-wide text-white transition-colors hover:bg-yoga-thangka"
              >
                Book a trial class
              </Link>
              <Link
                href={whatsappHref}
                className="rounded-full border border-yoga-saffron/35 bg-yoga-mist/80 px-7 py-3.5 text-sm font-bold tracking-wide text-yoga-text-buddhist backdrop-blur-sm transition-colors hover:bg-yoga-lotus/30"
              >
                WhatsApp us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trust bar */}
      <section className="border-y border-yoga-warm/50 bg-wash-trust py-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-4 text-sm text-yoga-earth sm:px-6 lg:px-8">
          {trustBadges.map((badge, index) => (
            <span key={badge} className="flex items-center gap-2">
              <span className={index % 2 === 0 ? "text-yoga-text-hindu" : "text-yoga-text-buddhist"}>
                ✦
              </span>
              {badge}
            </span>
          ))}
        </div>
      </section>

      {/* 3. Philosophy */}
      <section className="bg-wash-heading py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow={philosophy.eyebrow}
            title={philosophy.title}
            description={philosophy.description}
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {philosophy.points.map((point) => (
              <article
                key={point.title}
                className="card-sacred rounded-3xl border border-yoga-sand/80 bg-parchment p-7 text-center shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-yoga-lotus/50 text-yoga-vermillion">
                  ✦
                </div>
                <h3 className="font-display mt-5 text-xl font-semibold text-dharma-heading">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-yoga-slate">
                  {point.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Classes preview */}
      <section className="bg-wash-eyebrow py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Classes"
            title="Daily batches for every seeker"
            description="Morning and evening sessions in a calm, temple-like shala — beginners warmly welcome."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {classes.map((item) => (
              <article
                key={item.title}
                className="card-sacred rounded-3xl border border-yoga-sand/80 bg-parchment p-6 shadow-sm"
              >
                <h3 className="font-display text-xl font-semibold text-dharma-heading">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs font-bold uppercase tracking-wider text-eyebrow-dharma">
                  {item.time}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-yoga-slate">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link
              href="/classes"
              className="text-sm font-bold text-yoga-text-link hover:text-yoga-text-buddhist hover:underline"
            >
              View full schedule →
            </Link>
          </p>
        </div>
      </section>

      {/* 5. Teachings */}
      <section className="bg-wash-heading py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="The path"
            title="What we teach beyond the mat"
            description="Four pillars of practice — rooted in ancient Hindu and Buddhist wisdom."
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teachings.map((item, index) => {
              const symbolColors = [
                "text-yoga-text-hindu",
                "text-yoga-bodhi",
                "text-yoga-text-buddhist",
                "text-yoga-vermillion",
              ];
              return (
                <article
                  key={item.title}
                  className="card-sacred rounded-3xl border border-yoga-lotus/40 bg-parchment p-6 text-center shadow-sm"
                >
                  <span className={`font-display text-3xl ${symbolColors[index]}`}>
                    {item.symbol}
                  </span>
                  <h3 className="font-display mt-4 text-lg font-semibold text-dharma-heading">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-yoga-slate">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Prakriti Seva */}
      <section className="bg-wash-dharma py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <SectionHeading
              eyebrow={prakritiSeva.eyebrow}
              title={prakritiSeva.title}
              description={prakritiSeva.description}
            />
            <div className="grid gap-4 sm:grid-cols-2">
              {prakritiSeva.initiatives.map((item) => (
                <article
                  key={item.title}
                  className="card-sacred rounded-2xl border border-yoga-sage/25 bg-parchment p-5 shadow-sm"
                >
                  <h3 className="font-display text-base font-semibold text-yoga-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-yoga-slate">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-10 text-center lg:text-left">
            <Link
              href="/prakriti-seva"
              className="text-sm font-bold text-yoga-forest hover:underline"
            >
              Learn about our seva work →
            </Link>
          </p>
        </div>
      </section>

      {/* 7. Why Kalpa + stats */}
      <section className="bg-wash-heading py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={`Why ${institute.name}`}
                title="A shala built for stillness"
                description="Small groups, patient teachers, and a space that feels ancient — yet welcoming to modern life."
              />
              <ul className="mt-8 space-y-3">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-yoga-sand/60 bg-parchment px-4 py-3 text-sm text-yoga-earth backdrop-blur-sm"
                  >
                    <span className="mt-1 text-eyebrow-dharma">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card-sacred flex flex-col items-center justify-center rounded-3xl border border-yoga-sand/80 bg-parchment p-6 text-center shadow-sm"
                >
                  <p className="font-display text-3xl font-bold text-yoga-turmeric">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-xs font-medium uppercase tracking-wider text-yoga-slate">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. Testimonials */}
      <section className="bg-wash-eyebrow py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Voices of our sangha"
            title="What people say about us"
            description="Students who found calm, community, and a deeper practice at Kalpa Yogshala."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote
                key={item.id}
                className="card-sacred relative rounded-3xl border border-yoga-lotus/40 bg-parchment p-7 shadow-sm"
              >
                <span
                  className="font-display text-5xl leading-none text-yoga-lotus-deep/40"
                  aria-hidden
                >
                  "
                </span>
                <p className="mt-2 text-sm leading-relaxed text-yoga-earth italic">
                  {item.quote}
                </p>
                <footer className="mt-5 border-t border-yoga-sand pt-4">
                  <p className="font-display text-base font-semibold text-dharma-heading">
                    {item.name}
                  </p>
                  <p className="text-xs text-yoga-slate">{item.role}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 9. News */}
      <section className="bg-wash-eyebrow py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="News"
            title="From the shala & our community"
            description="Events, seva drives, and announcements from Kalpa Yogshala."
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {newsItems.map((item) => (
              <article
                key={item.slug}
                className="card-sacred flex h-full flex-col rounded-3xl border border-yoga-sand/80 bg-parchment p-6 shadow-sm"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-eyebrow-dharma">
                  {item.category}
                  <span className="mx-2 text-yoga-slate">·</span>
                  {formatNewsDate(item.date)}
                </p>
                <h3 className="font-display mt-3 text-lg font-semibold text-dharma-heading">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-yoga-slate">
                  {item.excerpt}
                </p>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link
              href="/news"
              className="text-sm font-bold text-yoga-text-link hover:text-yoga-text-buddhist hover:underline"
            >
              Read all news →
            </Link>
          </p>
        </div>
      </section>

      {/* 10. CTA */}
      <section className="bg-wash-dharma px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="cta-temple mx-auto max-w-3xl rounded-3xl px-6 py-14 text-center sm:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-yoga-lotus">
            Begin your journey
          </p>
          <h2 className="font-display mt-4 text-4xl font-bold text-white sm:text-5xl">
            Step off the noise. Step onto the mat.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-yoga-incense">
            Visit us for a trial class, join a morning batch, or volunteer for
            our next Prakriti Seva drive. All are welcome.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-yoga-saffron px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-yoga-turmeric"
            >
              Contact us
            </Link>
            <Link
              href="/classes"
              className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              View classes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
