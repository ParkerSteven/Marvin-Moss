import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import GoldRule from "@/components/GoldRule";
import bookCover from "@/assets/book-cover.jpg";
import { reviews, Review } from "@/data/reviews";
import { Star, ChevronDown, ChevronUp } from "lucide-react";

const ReviewCard = ({ review }: { review: Review }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-stone/50 border border-gold/10 p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 rounded-sm flex flex-col h-full">
      <div className="flex mb-4 text-gold shrink-0">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star 
            key={i} 
            size={18} 
            className={i < review.stars ? "fill-gold text-gold" : "text-gold/30"} 
          />
        ))}
      </div>
      <div className={`font-body text-navy-deep/80 leading-relaxed text-sm md:text-base mb-6 space-y-4 ${isExpanded ? '' : 'line-clamp-[7]'}`}>
        {review.text.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
      
      <div className="mt-auto flex flex-col items-start w-full">
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gold text-sm font-bold uppercase tracking-widest flex items-center gap-1 mb-6 hover:text-navy-deep transition-colors"
        >
          {isExpanded ? (
            <>Read Less <ChevronUp size={16} /></>
          ) : (
            <>Read More <ChevronDown size={16} /></>
          )}
        </button>
        <p className="font-body font-bold w-full text-navy-deep uppercase tracking-widest text-xs border-t border-gold/20 pt-4">
          — {review.author}
        </p>
      </div>
    </div>
  );
};

const AboutBook = () => (
  <Layout>
    <PageBanner 
      title="About the Book" 
      subtitle="A memoir of service, identity, and a life lived across decades of change." 
    />

    {/* Book Cover Showcase */}
    <section className="parchment-inset py-12 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <ScrollReveal>
          <div className="flex justify-center lg:justify-end">
            <div className="relative group p-2 border border-gold/20 bg-stone/5 backdrop-blur-sm shadow-2xl">
              <div className="absolute inset-0 border border-gold/10 -m-4 pointer-events-none" />
              <img
                src={bookCover}
                alt="Witness to the American Century cover"
                className="w-64 md:w-80 shadow-2xl transform rotate-[-2deg] group-hover:rotate-0 transition-transform duration-700"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="max-w-xl">
            <h2 className="heading-navy text-3xl md:text-4xl mb-6 tracking-wide">WEST POINT & THE BEGINNING</h2>
            <GoldRule className="mb-8 w-24" />
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed italic border-l-2 border-gold/30 pl-6">
              At just 17, Marvin F. Moss entered West Point, marking the start of a life shaped by discipline, learning, and ambition. This defining moment set the foundation for decades of service, personal growth, and a journey far beyond what he had imagined.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>

    {/* Section 2: Service & Responsibility */}
    <div className="section-dark py-20 px-6 bg-navy-deep">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="heading-stone text-3xl md:text-4xl mb-6 tracking-widest uppercase">SERVICE & RESPONSIBILITY</h2>
            <GoldRule className="mx-auto mb-10 w-32" />
            <p className="font-body text-lg md:text-xl text-stone/80 leading-relaxed max-w-3xl mx-auto font-light">
              From his time as an Army officer to his work as a senior aide on Capitol Hill, Moss’s life reflects a deep and sustained commitment to public service. His experiences reveal the demands of leadership and the realities of working within national institutions.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>

    {/* Early Feedback Section */}
    <div className="parchment-inset py-20 md:py-28 border-y border-gold/20">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="heading-navy text-3xl md:text-4xl mb-6 tracking-widest uppercase">Early Feedback</h2>
            <GoldRule className="mx-auto mb-10 w-32" />
            <p className="font-body text-lg md:text-xl text-navy-deep/80 leading-relaxed max-w-3xl mx-auto italic mb-12">
              Advance praise for Witness to the American Century.
            </p>
          </div>
        </ScrollReveal>

        {/* Use items-stretch here to ensure all columns match the height of the tallest item in the row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {reviews.map((review, index) => (
            <ScrollReveal key={review.id} delay={index * 0.1} className="h-full">
              <ReviewCard review={review} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>

    {/* Section 3: A Life Beyond Expectation */}
    <div className="section-dark py-20 md:py-28 bg-navy-deep">
      <div className="max-w-4xl mx-auto text-center px-4">
        <ScrollReveal>
          <h2 className="heading-stone text-3xl md:text-4xl mb-6 tracking-widest uppercase">A LIFE BEYOND EXPECTATION</h2>
          <GoldRule className="mx-auto mb-10 w-32" />
          <p className="font-body text-lg md:text-xl text-stone/80 leading-relaxed max-w-3xl mx-auto font-light">
            Spanning more than eight decades, Moss’s journey is one of exploration, achievement, and self-discovery. From national leadership to transforming his local community in rural Virginia, his life stands as a reflection of purpose, resilience, and lived experience.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-20 md:mt-24">
            <Link to="/" className="btn-gold-outline tracking-widest uppercase text-xs px-10">
              Back to Home
            </Link>
            <Link to="/book-platforms" className="btn-gold-solid tracking-widest uppercase text-xs px-10 bg-gold text-navy-deep hover:bg-gold-light border-gold hover:border-gold-light">
              BUY NOW
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </Layout>
);

export default AboutBook;
