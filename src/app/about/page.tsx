import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { institute } from "@/lib/site-data";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About"
        title={`About ${institute.name}`}
        description="Expert-led yoga in Saraswati Vihar, Dehradun — traditional practice in a calm, motivating studio."
      />

      <section className="bg-wash-heading py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Dehradun's trusted yoga studio"
            description={`Rated ${institute.googleRating}★ on Google with ${institute.reviewCount} reviews — Kalpa Yogashala is known for Ashtanga yoga, holistic wellness, and a peaceful ambience.`}
          />
          <div className="mt-8 space-y-5 text-base leading-relaxed text-yoga-earth">
            <p>
              {institute.name} is located at {institute.address}. We offer a perfect
              blend of traditional yoga practices and holistic wellness — helping students
              improve flexibility, strength, balance, and inner peace under experienced
              instructors.
            </p>
            <p>
              Our studio is loved for its calm ambience, soft music, low lighting, and
              welcoming staff. Whether you are new to yoga or deepening your Ashtanga
              practice, you will find a peaceful and motivating environment here.
            </p>
            <p>
              We also conduct{" "}
              <strong className="font-semibold text-yoga-forest">corporate yoga sessions</strong>{" "}
              across Dehradun for teams that want better wellbeing and workplace productivity.
              Call or WhatsApp us to book a trial class or enquire about timings and fees.
            </p>
            <p>
              Follow us on{" "}
              <a
                href={institute.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-yoga-text-link hover:underline"
              >
                Instagram @kalpa_yogashala
              </a>{" "}
              for updates, or{" "}
              <Link href="/contact" className="font-bold text-yoga-text-link hover:underline">
                contact us
              </Link>{" "}
              directly at {institute.phone}.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
