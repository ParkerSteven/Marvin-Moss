import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import GoldRule from "@/components/GoldRule";
import ScrollReveal from "@/components/ScrollReveal";

interface ChapterPageProps {
  title: string;
  subtitle: string;
  introLabel: string;
  introHeading: string;
  themes: string[];
}

const ChapterPage = ({ title, subtitle, introLabel, introHeading, themes }: ChapterPageProps) => (
  <Layout>
    <PageBanner title={title} subtitle={subtitle} />

    {/* Intro */}
    <div className="parchment-inset">
      <ScrollReveal>
        <p className="label-gold text-sm mb-3">{introLabel}</p>
        <h2 className="heading-navy mb-6">{introHeading}</h2>
        <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-4">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </p>
        <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
        </p>
      </ScrollReveal>
    </div>

    {/* Pull Quote */}
    <section className="section-deep py-16 md:py-24 px-6">
      <ScrollReveal>
        <blockquote className="quote-gold max-w-3xl mx-auto">
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br />
          Sed do eiusmod tempor incididunt ut labore."
        </blockquote>
        <p className="text-center font-body text-sm text-stone/50 mt-6">— Marvin F. Moss</p>
      </ScrollReveal>
    </section>

    {/* Two Column Content */}
    <div className="parchment-inset">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <ScrollReveal>
          <div className="space-y-4">
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae.
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="border border-gold/40 aspect-[4/3] flex items-center justify-center bg-navy/5">
            <p className="font-subtitle text-base text-gold-muted italic">[Chapter Photo Placeholder]</p>
          </div>
        </ScrollReveal>
      </div>
    </div>

    {/* Key Themes */}
    <section className="section-dark py-16 md:py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <ScrollReveal>
          <div className="border border-gold/30 p-8 md:p-12">
            <p className="font-heading text-sm text-gold tracking-[0.08em] mb-6">KEY THEMES IN THIS CHAPTER</p>
            <GoldRule wide className="mb-6" />
            <div className="flex flex-wrap gap-3">
              {themes.map((theme) => (
                <span key={theme} className="font-subtitle text-base text-stone/80 italic">
                  {theme} ·
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="text-center mt-12">
            <Link to="/" className="btn-gold-outline">← Back to Home</Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default ChapterPage;
