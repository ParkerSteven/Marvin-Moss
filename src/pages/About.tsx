import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import GoldRule from "@/components/GoldRule";
import ScrollReveal from "@/components/ScrollReveal";
import authorPortrait from "@/assets/author-portrait.jpg";

const timelineMilestones = [
  { year: "1937", title: "Born in Hagerstown, Maryland", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
  { year: "1955", title: "Enters West Point", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam, quis nostrud exercitation." },
  { year: "1960s", title: "Africa & Global Service", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum." },
  { year: "1967", title: "Pentagon & McNamara", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Excepteur sint occaecat cupidatat non proident." },
  { year: "1969", title: "Vietnam & Departure", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed ut perspiciatis unde omnis iste natus error." },
  { year: "1970s–1995", title: "Capitol Hill & Senate", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nemo enim ipsam voluptatem quia voluptas sit." },
];

const About = () => (
  <Layout>
    <PageBanner label="About" title="MARVIN F. MOSS" subtitle="Soldier. Statesman. Witness to History." />

    {/* Large Author Photo */}
    <section className="section-dark px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="border border-gold/30 p-1">
            <img src={authorPortrait} alt="Marvin F. Moss" className="w-full aspect-[16/9] object-cover object-top" />
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Three Columns */}
    <div className="parchment-inset">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
        {[
          { title: "The Early Years", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit. Excepteur sint occaecat cupidatat non proident sunt in culpa." },
          { title: "A Life of Service", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit. Excepteur sint occaecat cupidatat non proident sunt in culpa." },
          { title: "The Writer's Voice", text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit. Excepteur sint occaecat cupidatat non proident sunt in culpa." },
        ].map((col, i) => (
          <ScrollReveal key={i} delay={i * 0.15}>
            <h3 className="font-heading text-lg text-navy-deep tracking-[0.04em] mb-4">{col.title}</h3>
            <p className="font-body text-base text-navy-deep/75 leading-relaxed">{col.text}</p>
          </ScrollReveal>
        ))}
      </div>

      {/* Blockquote */}
      <ScrollReveal>
        <div className="mt-16 md:mt-20 text-center">
          <GoldRule className="mb-8" />
          <blockquote className="font-subtitle text-2xl md:text-3xl text-gold-muted italic max-w-2xl mx-auto leading-relaxed">
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore."
          </blockquote>
          <GoldRule className="mt-8" />
        </div>
      </ScrollReveal>
    </div>

    {/* Vertical Timeline */}
    <section className="section-dark py-20 md:py-28 px-6">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="label-gold text-sm text-center mb-12">A LIFE IN TIME</p>
        </ScrollReveal>
        <div className="relative border-l border-gold/30 ml-4 md:ml-8 pl-8 md:pl-12 space-y-12">
          {timelineMilestones.map((m, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="relative">
                <div className="absolute -left-[calc(2rem+5px)] md:-left-[calc(3rem+5px)] top-1.5 w-3 h-3 bg-gold rounded-full border-2 border-navy" />
                <p className="font-heading text-sm text-gold tracking-[0.08em] mb-1">{m.year}</p>
                <h4 className="font-subtitle text-xl text-stone mb-2">{m.title}</h4>
                <p className="font-body text-base text-stone/60">{m.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <div className="text-center mt-16">
            <Link to="/" className="btn-gold-outline">← Back to Home</Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default About;
