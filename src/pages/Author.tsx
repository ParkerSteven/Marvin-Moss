import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import GoldRule from "@/components/GoldRule";
import ScrollReveal from "@/components/ScrollReveal";
import authorPortrait from "@/assets/author-portrait.jpg";

const timelineMilestones = [
  { 
    year: "1937", 
    title: "Born in Hagerstown, Maryland", 
    text: "Marvin F. Moss was born in Hagerstown, Maryland, beginning a life that would later span decades of service, exploration, and personal growth." 
  },
  { 
    year: "1954", 
    title: "Enters West Point", 
    text: "At just 17 years old, Moss entered West Point and marked the start of a lifelong journey shaped by discipline, learning, and ambition." 
  },
  { 
    year: "1960s", 
    title: "Army Service & Global Experience", 
    text: "As an Army officer, Moss began a career defined by service, adventure, and exposure to the wider world, laying the foundation for his future leadership roles." 
  },
  { 
    year: "Late 1960s – 1970s", 
    title: "Transition to Public Service", 
    text: "Following his military career, Moss moved into public service and took on responsibilities that reflected his growing commitment to national leadership and governance." 
  },
  { 
    year: "1970s–1990s", 
    title: "Capitol Hill & National Leadership", 
    text: "Served as a senior aide on Capitol Hill and leading organizations at the national level, Moss contributed to public life through decades of leadership and institutional involvement." 
  },
  { 
    year: "Later Years", 
    title: "Community Impact & Faith", 
    text: "In retirement, Moss continued to serve by transforming his rural Virginia community and supporting the establishment of the first Orthodox monastery in Central Virginia that reflects his deep personal faith." 
  },
];

const Author = () => (
  <Layout>
    <PageBanner 
      label="Author" 
      title="Marvin F. Moss" 
      subtitle="A Life of Public Service, Personal Reflection, and Lived Experience." 
    />

    {/* Large Author Photo */}
    <section className="section-dark px-6 pb-16">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="flex justify-center">
            <div className="relative group p-1 border border-gold/30 rounded-full">
              <div className="absolute inset-0 border border-gold/10 -m-4 rounded-full" />
              <div className="w-64 h-64 md:w-80 md:h-80 overflow-hidden rounded-full border-4 border-navy-deep shadow-2xl">
                <img
                  src={authorPortrait}
                  alt="Marvin F. Moss"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Three Columns - Section 2 */}
    <div className="parchment-inset py-20">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
        <ScrollReveal delay={0.1}>
          <h3 className="font-heading text-xl text-navy-deep tracking-widest mb-6 uppercase border-b border-gold/20 pb-2">THE EARLY YEARS</h3>
          <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
            Marvin F. Moss entered West Point at just 17, beginning a life shaped by curiosity, discipline, and a drive for growth. From an early age, his journey was defined by a desire to learn, explore, and understand both himself and the world around him.
          </p>
        </ScrollReveal>
        
        <ScrollReveal delay={0.2}>
          <h3 className="font-heading text-xl text-navy-deep tracking-widest mb-6 uppercase border-b border-gold/20 pb-2">A LIFE OF SERVICE</h3>
          <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
            Guided by his lifelong belief—“Qui vit sans folie n’est pas si sage qu’il croit”, Moss built a distinguished career spanning more than eight decades. His path included service as an Army officer, a senior aide on Capitol Hill, and a leader within national organizations. Even in retirement, he remained active and contributed meaningfully to his rural Virginia community and supporting the establishment of the first Orthodox monastery in Central Virginia.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <h3 className="font-heading text-xl text-navy-deep tracking-widest mb-6 uppercase border-b border-gold/20 pb-2">THE WRITER’S VOICE</h3>
          <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
            With honesty, humor, and a deep understanding of the American people, Moss reflects on a life that exceeded even his earliest expectations. From the moment he first entered West Point decades ago, his journey unfolded into one of remarkable achievement, personal growth, and experiencing purpose.
          </p>
        </ScrollReveal>
      </div>

      {/* Quote Section */}
      <ScrollReveal>
        <div className="mt-20 md:mt-24 text-center">
          <GoldRule className="mx-auto mb-10 max-w-[200px]" />
          <blockquote className="font-subtitle text-2xl md:text-4xl text-gold-muted italic max-w-4xl mx-auto leading-relaxed px-4">
            “A life of service, discovery, and purpose beyond what he ever imagined at seventeen.”
          </blockquote>
          <GoldRule className="mx-auto mt-10 max-w-[200px]" />
        </div>
      </ScrollReveal>
    </div>

    {/* Section 3: A Life Reflected */}
    <section className="section-dark py-24 md:py-32 px-6 bg-navy-deep">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <p className="label-gold text-sm text-center mb-16 tracking-[0.3em] font-heading uppercase">A Life Reflected</p>
        </ScrollReveal>
        
        <div className="relative border-l border-gold/20 ml-4 md:ml-8 pl-8 md:pl-16 space-y-16">
          {timelineMilestones.map((m, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="relative group">
                <div className="absolute -left-[calc(2rem+6px)] md:-left-[calc(4rem+6px)] top-2 w-3 h-3 bg-gold rounded-full border-2 border-navy-deep ring-4 ring-gold/10 group-hover:scale-125 transition-transform" />
                <div className="mb-2">
                  <span className="font-heading text-sm text-gold tracking-widest uppercase bg-gold/5 px-2 py-1 rounded-sm border border-gold/10">
                    {m.year}
                  </span>
                </div>
                <h4 className="font-subtitle text-2xl text-stone mb-3 tracking-wide">{m.title}</h4>
                <p className="font-body text-lg text-stone/60 leading-relaxed font-light">
                  {m.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-24">
            <Link to="/" className="btn-gold-outline tracking-widest uppercase text-xs px-10">
              Back to Home
            </Link>
            <Link to="/book-platforms" className="btn-gold-solid tracking-widest uppercase text-xs px-10">
              BUY NOW
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  </Layout>
);

export default Author;
