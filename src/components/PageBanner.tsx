import GoldRule from "./GoldRule";
import ScrollReveal from "./ScrollReveal";

interface PageBannerProps {
  label?: string;
  title: string;
  subtitle?: string;
}

const PageBanner = ({ label, title, subtitle }: PageBannerProps) => (
  <section className="section-deep pt-28 md:pt-36 pb-16 md:pb-24 text-center px-6">
    <ScrollReveal>
      <GoldRule className="mb-6" />
      {label && <p className="label-gold text-sm mb-4">{label}</p>}
      <h1 className="font-heading text-3xl md:text-5xl lg:text-6xl text-stone tracking-[0.04em] mb-4 max-w-4xl mx-auto">
        {title}
      </h1>
      {subtitle && (
        <p className="font-subtitle text-lg md:text-xl text-gold italic max-w-2xl mx-auto mt-4">
          {subtitle}
        </p>
      )}
      <GoldRule className="mt-6" />
    </ScrollReveal>
  </section>
);

export default PageBanner;
