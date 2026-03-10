import { ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import GoldRule from "@/components/GoldRule";
import bookCover from "@/assets/book-cover.jpg";

const platforms = [
  {
    name: "Amazon",
    description: "Available in hardcover, paperback, and Kindle editions.",
    url: "#",
  },
  {
    name: "Barnes & Noble",
    description: "Order online or find it at your local store.",
    url: "#",
  },
  {
    name: "Books-A-Million",
    description: "Available for order and in-store pickup.",
    url: "#",
  },
  {
    name: "IndieBound",
    description: "Support your local independent bookstore.",
    url: "#",
  },
  {
    name: "Apple Books",
    description: "Read on your iPhone, iPad, or Mac.",
    url: "#",
  },
  {
    name: "Google Play Books",
    description: "Available as an eBook on Google's platform.",
    url: "#",
  },
];

const BookPlatforms = () => (
  <Layout>
    <PageBanner
      title="Get the Book"
      subtitle="Where to find Witness to the American Century."
    />

    {/* Book + Info */}
    <div className="parchment-inset">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <ScrollReveal>
          <div className="flex justify-center">
            <div className="relative" style={{ perspective: "1000px" }}>
              <img
                src={bookCover}
                alt="Witness to the American Century book cover"
                className="w-64 md:w-80 shadow-2xl"
                style={{ transform: "rotateY(-8deg) rotateX(2deg)" }}
              />
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="label-gold text-sm mb-3">Now Available</p>
          <h2 className="heading-navy mb-6">
            Witness to the American Century
          </h2>
          <p className="font-subtitle text-lg text-gold-muted italic mb-2">
            A Look Back — "An Unexpected Life Well Lived"
          </p>
          <p className="font-body text-navy-deep/70 mb-2">
            By Marvin F. Moss
          </p>
          <GoldRule className="my-6" />
          <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <div className="font-body text-sm text-navy-deep/60 space-y-1">
            <p><strong>ISBN:</strong> 000-0-000000-00-0</p>
            <p><strong>Publisher:</strong> Publisher information forthcoming</p>
            <p><strong>Pages:</strong> TBD</p>
          </div>
        </ScrollReveal>
      </div>
    </div>

    {/* Platform Links */}
    <section className="section-dark py-16 md:py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="label-gold text-sm text-center mb-3">PURCHASE</p>
          <h2 className="heading-stone text-center mb-12">Available On These Platforms</h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {platforms.map((platform, i) => (
            <ScrollReveal key={platform.name} delay={i * 0.1}>
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="chapter-card flex flex-col items-center text-center h-full hover:border-gold/60 transition-colors duration-300"
              >
                <ExternalLink className="text-gold mb-4" size={24} />
                <h3 className="font-heading text-sm text-stone tracking-[0.06em] mb-2">
                  {platform.name}
                </h3>
                <p className="font-body text-sm text-stone/60">
                  {platform.description}
                </p>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default BookPlatforms;
