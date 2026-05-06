import { ExternalLink } from "lucide-react";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import GoldRule from "@/components/GoldRule";
import bookCover from "@/assets/book-cover.jpg";

const platforms = [
  {
    name: "AMAZON",
    description: "Find Witness to the American Century on Amazon.",
    url: "#",
  },
  {
    name: "BARNES & NOBLE",
    description: "Check availability through Barnes & Noble online or in-store.",
    url: "#",
  },
  {
    name: "APPLE BOOKS",
    description: "Look for digital availability on Apple Books.",
    url: "#",
  },
  {
    name: "GOOGLE PLAY BOOKS",
    description: "Check for ebook availability on Google Play Books.",
    url: "#",
  },
];

const BookPlatforms = () => (
  <Layout>
    <PageBanner
      title="Get the Book"
      subtitle="Find Witness to the American Century by Marvin F. Moss."
    />
    <div className="bg-navy-deep py-12 flex justify-center border-b border-gold/10">
      <ScrollReveal>
        <button 
          onClick={() => document.getElementById('platforms')?.scrollIntoView({ behavior: 'smooth' })}
          className="btn-gold-solid px-16 py-4 tracking-[0.3em] text-xs uppercase shadow-2xl hover:scale-105 transition-transform"
        >
          BUY NOW
        </button>
      </ScrollReveal>
    </div>

    {/* Platform Links - Section 3 */}
    <section id="platforms" className="section-dark py-24 md:py-32 px-6 bg-navy-deep">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="label-gold text-sm tracking-[0.3em] font-heading uppercase mb-4">Availability</p>
            <h2 className="heading-stone text-4xl md:text-5xl font-heading tracking-wider">Purchase Platforms</h2>
            <GoldRule className="mx-auto mt-8 w-32" />
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {platforms.map((platform, i) => (
            <ScrollReveal key={platform.name} delay={i * 0.1}>
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-full flex flex-col p-8 bg-stone/5 border border-gold/10 hover:border-gold/30 transition-all duration-500 rounded-sm overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 transform translate-x-4 -translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500">
                  <ExternalLink className="text-gold/40 group-hover:text-gold" size={18} />
                </div>
                
                <h3 className="font-heading text-lg text-gold tracking-widest mb-4 border-b border-gold/10 pb-2">
                  {platform.name}
                </h3>
                <p className="font-body text-sm text-stone/60 leading-relaxed group-hover:text-stone/80 transition-colors">
                  {platform.description}
                </p>
                
                <div className="mt-auto pt-6 flex items-center text-[10px] text-gold tracking-[0.2em] font-heading opacity-100 group-hover:opacity-100 transition-opacity">
                  GO TO PLATFORM →
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default BookPlatforms;
