import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { institute } from "@/lib/site-data";

export const metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  const whatsappNumber = institute.whatsapp.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent("Namaste — I'd like to enquire about a trial class at Kalpa Yogashala.")}`;

  return (
    <div>
      <PageHero
        eyebrow="Contact"
        title="Contact & visit"
        description="Book a trial class, ask about Ashtanga and evening batch timings, or enquire about corporate yoga in Dehradun."
      />

      <section className="bg-wash-heading py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-yoga-sand bg-parchment p-8 shadow-sm">
            <SectionHeading
              eyebrow="Reach us"
              title="We welcome every seeker"
              description="Call, WhatsApp, or visit our studio in Saraswati Vihar, Dehradun."
            />
            <dl className="mt-8 space-y-5">
              <div>
                <dt className="text-sm font-bold uppercase tracking-wider text-eyebrow-dharma">
                  Address
                </dt>
                <dd className="mt-1 text-yoga-earth">{institute.address}</dd>
                {institute.googleMaps && (
                  <dd className="mt-2">
                    <a
                      href={institute.googleMaps}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold text-yoga-text-link hover:underline"
                    >
                      Open in Google Maps →
                    </a>
                  </dd>
                )}
              </div>
              <div>
                <dt className="text-sm font-bold uppercase tracking-wider text-eyebrow-dharma">
                  Phone
                </dt>
                <dd className="mt-1 text-yoga-earth">
                  <a href={`tel:${institute.phone.replace(/\s/g, "")}`} className="hover:text-yoga-text-hindu">
                    {institute.phone}
                  </a>
                </dd>
              </div>
              {institute.instagram && (
                <div>
                  <dt className="text-sm font-bold uppercase tracking-wider text-eyebrow-dharma">
                    Instagram
                  </dt>
                  <dd className="mt-1 text-yoga-earth">
                    <a
                      href={institute.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-yoga-text-link hover:underline"
                    >
                      @kalpa_yogashala
                    </a>
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-sm font-bold uppercase tracking-wider text-eyebrow-dharma">
                  Hours
                </dt>
                <dd className="mt-1 text-yoga-earth">{institute.hours}</dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full bg-yoga-vermillion px-7 py-3 text-sm font-bold text-white hover:bg-yoga-maroon"
              >
                Message on WhatsApp
              </a>
              <a
                href={`tel:${institute.phone.replace(/\s/g, "")}`}
                className="inline-flex rounded-full border border-yoga-saffron/40 px-7 py-3 text-sm font-bold text-yoga-text-hindu hover:bg-yoga-sand"
              >
                Call {institute.phone}
              </a>
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-yoga-slate">
            Explore our{" "}
            <Link href="/classes" className="font-bold text-yoga-text-link hover:text-yoga-text-buddhist hover:underline">
              class schedule
            </Link>{" "}
            or{" "}
            <Link href="/about" className="font-bold text-yoga-text-link hover:text-yoga-text-hindu hover:underline">
              learn more about us
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
