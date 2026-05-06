import { Link } from "react-router-dom";
import { ChevronDown, Plus, Minus } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import GoldRule from "@/components/GoldRule";
import ScrollReveal from "@/components/ScrollReveal";
import heroLandscape from "@/assets/hero-landscape.jpg";
import bookCover from "@/assets/book-cover.jpg";
import authorPortrait from "@/assets/author-portrait.jpg";
import iconMilitary from "@/assets/icon-military.png";
import iconCompass from "@/assets/icon-compass.png";
import iconCapitol from "@/ assets/icon-capitol.png";



const timelineEvents = [
  { year: "1937", text: "Born on October 4, 1937" },
  { year: "1955", text: "Graduates high school and enters the United States Military Academy at West Point" },
  { year: "1955–1959", text: "Cadet years at West Point" },
  { year: "1959–1969", text: "Military career, including international assignments and Pentagon service" },
  { year: "1968–1969", text: "Vietnam War service with the 101st Airmobile Division" },
  { year: "December 1969", text: "Resigns from the Army and begins transition to political career" },
  { year: "1970", text: "Works on congressional campaign of Goodloe E. Byron" },
  { year: "1974", text: "Meets his life partner, Stephen J. Juli, a relationship that would define and enrich the decades ahead." },
  { year: "1969–1995", text: "Career in government, politics, and community leadership" },
  { year: "1991", text: "Purchases historic home in Palmyra, Virginia" },
  { year: "1995", text: "Moves permanently to Virginia and begins retirement phase" },
  { year: "2026", text: "Stephen J. Juli passes away on January 1, 2026." },
];

const faqItems = [
  { q: "What makes this memoir unique?", a: "It combines military service, public leadership, and deeply personal identity struggles in one honest narrative." },
  { q: "What period of life does the book cover?", a: "The memoir spans several decades, from early life through military and long-term public service." },
  { q: "Does the book focus more on career or personal life?", a: "It balances both, showing how personal identity and professional service shaped each other." },
];

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gold/20">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left">
        <span className="font-subtitle text-lg text-stone tracking-wide">{q}</span>
        {open ? <Minus className="text-gold shrink-0" size={20} /> : <Plus className="text-gold shrink-0" size={20} />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="font-body text-stone/70 pb-5 pr-8 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Index = () => {
  return (
    <Layout>
      {/* HomePage - Section 1 */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroLandscape})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/75 to-navy-deep/40" />
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto pt-20">
          <ScrollReveal>
            <div className="flex flex-col items-center">
              <p className="font-heading text-xs md:text-sm text-gold tracking-[0.2em] mb-4 uppercase">
                MARVIN F. MOSS PRESENTS
              </p>
              <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-stone tracking-[0.04em] leading-tight mb-8">
                WITNESS TO THE AMERICAN CENTURY
              </h1>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-subtitle text-xl md:text-2xl text-gold italic mb-8">
              A Look Back — One Life Lived Through America’s Defining Moments
            </p>
            <p className="font-body text-lg text-stone/80 max-w-3xl mx-auto mb-10 leading-relaxed">
              From the discipline of West Point to the realities of war, from the halls of government to a life shaped by personal truth, this is the story of one man navigating identity, duty, and change across a transformative century in American history.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link to="/author" className="btn-gold-outline min-w-[200px]">
                EXPLORE HIS JOURNEY
              </Link>
              <Link to="/book-platforms" className="btn-gold-solid min-w-[200px]">
                BUY NOW
              </Link>
            </div>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer">
          <ChevronDown className="text-gold" size={28} />
        </div>
      </section>

      {/* Section 2: The Memoir */}
      <div className="parchment-inset py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <ScrollReveal>
            <div className="flex justify-center">
              <div className="relative" style={{ perspective: "1000px" }}>
                <img
                  src={bookCover}
                  alt="Witness to the American Century book cover"
                  className="w-64 md:w-80 shadow-2xl rounded-sm"
                  style={{ transform: "rotateY(-10deg) rotateX(4deg)" }}
                />
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="label-gold text-sm mb-3 tracking-[0.1em]">THE MEMOIR</p>
            <h2 className="heading-navy mb-6">
              One Man. Eight Decades. One American Century.
            </h2>
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-6">
              Witness to the American Century follows Marvin F. Moss through a life defined by discipline, service, and personal truth. From his formative years at West Point to the realities of war, and from his work within the United States Senate to the challenges in a restrictive era, this memoir offers a rare, firsthand perspective on both personal and national transformation. Through decades of change, Moss reflects on duty, identity, and the evolving character of America itself.
            </p>
            <blockquote className="border-l-4 border-gold pl-6 my-8 py-2">
              <p className="font-subtitle text-xl md:text-2xl text-gold-muted italic leading-relaxed">
                "I was not supposed to have this life.<br />
                But I did and what a life it was."
              </p>
            </blockquote>
            <div className="flex flex-col sm:flex-row items-center gap-8 mt-10">
              <Link to="/about-book" className="group font-heading text-sm text-gold tracking-[0.1em] hover:text-gold-muted transition-colors flex items-center gap-2">
                Read the Full Story →
              </Link>
              <Link to="/book-platforms" className="btn-gold-solid px-8 py-3 text-[10px] tracking-[0.2em] uppercase">
                BUY NOW
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Section 3: A Life in Time (Premium Heritage Journey) */}
      <section className="section-dark py-24 md:py-40 px-6 relative overflow-hidden bg-navy-deep">
        {/* Ambient Glows */}
        <div className="absolute top-0 left-1/4 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-gold/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-gold/5 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" />
        
        <div className="max-w-5xl mx-auto relative px-0 md:px-6">
          <ScrollReveal>
            <div className="text-center mb-16 md:mb-24">
              <GoldRule className="mx-auto mb-6" />
              <p className="label-gold text-[10px] md:text-sm tracking-[0.4em] font-heading uppercase mb-4">A LIFE IN TIME</p>
              <h2 className="heading-stone text-3xl md:text-5xl font-heading tracking-wider px-4">The Heritage Journey</h2>
            </div>
          </ScrollReveal>
          
          <div className="relative">
            {/* Elegant Central Line */}
            <div className="absolute left-[30px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-gold/30 to-transparent -translate-x-1/2" />
            
            <div className="space-y-12 md:space-y-32">
              {timelineEvents.map((ev, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className={`relative flex flex-col md:flex-row items-center group`}>
                    
                    {/* The Milestone Marker */}
                    <div className="absolute left-[30px] md:left-1/2 w-8 h-8 md:w-10 md:h-10 -translate-x-1/2 z-20 flex items-center justify-center">
                      <div className="absolute inset-0 bg-navy-deep rounded-full border border-gold/40 ring-4 ring-navy-deep" />
                      <div className="w-2 h-2 bg-gold rounded-full shadow-[0_0_10px_rgba(212,175,55,0.8)] group-hover:scale-150 transition-transform duration-500" />
                    </div>
                    
                    {/* The Content Card */}
                    <div className={`w-full md:w-[45%] pl-16 md:pl-0 ${i % 2 === 0 ? "md:mr-auto text-left" : "md:ml-auto text-left md:text-right"}`}>
                      <div className={`relative p-5 md:p-8 rounded-sm bg-stone/5 backdrop-blur-sm border border-gold/10 hover:border-gold/30 transition-all duration-500 shadow-xl group/card`}>
                        {/* Connecting Line Decoration */}
                        <div className={`hidden md:block absolute top-1/2 w-8 h-[1px] bg-gold/30 ${i % 2 === 0 ? "-right-8" : "-left-8"}`} />
                        
                        <div className={`flex flex-col ${i % 2 === 0 ? "" : "md:items-end"}`}>
                          <span className="font-heading text-lg md:text-xl text-gold mb-2 md:mb-3 tracking-[0.1em] drop-shadow-sm">{ev.year}</span>
                          <div className={`w-10 md:w-12 h-[2px] bg-gold/40 mb-3 md:mb-4 ${i % 2 === 0 ? "" : "md:ml-auto"}`} />
                          <p className="font-body text-stone/80 text-sm md:text-lg leading-relaxed font-light">
                            {ev.text}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Year background decoration for large screens */}
                    <div className={`hidden lg:block absolute top-1/2 -translate-y-1/2 font-heading text-8xl text-stone/[0.03] select-none pointer-events-none transition-all duration-700 group-hover:text-stone/[0.07] ${i % 2 === 0 ? "left-[60%]" : "right-[60%]"}`}>
                      {ev.year.split('–')[0]}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Pull Quote */}
      <section className="section-deep py-24 md:py-36 px-6 relative">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center">
            <blockquote className="quote-gold mb-10">
              "I would never have imagined the direction my life would take, or the experiences I would have nor how profoundly America changed during my lifetime."
            </blockquote>
            <p className="font-heading text-sm text-gold-muted tracking-[0.2em] uppercase">
              — Marvin F. Moss
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 5: Soldier. Public Servant. Witness. */}
      <div className="parchment-inset py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <h2 className="heading-navy mb-4">Soldier. Public Servant. Witness.</h2>
            <div className="space-y-6 font-body text-lg text-navy-deep/80 leading-relaxed">
              <p className="font-subtitle text-navy-deep italic text-xl border-l-2 border-gold/30 pl-4 mb-6">
                Marvin F. Moss is a graduate of the United States Military Academy at West Point and served for a decade in the U.S. Army, including combat duty in Vietnam. Following his military career, he spent years in public service on Capitol Hill, worked in both the House of Representatives and the United States Senate, where he served as Chief of Staff for 18 years.
              </p>
              <p>
                Throughout his life, Moss has been deeply involved in leadership roles across government and community initiatives. In retirement, he became a driving force behind numerous organizations in rural Virginia and contributed to land preservation, community development, and historical conservation. His memoir reflects a lifetime of service, resilience, and firsthand experience across a rapidly changing America.
              </p>
            </div>
            <div className="mt-10">
              <Link to="/author" className="btn-gold-outline uppercase">
                Read Full Biography
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative group p-1 border border-gold/30 rounded-full">
                <div className="absolute inset-x-0 inset-y-0 border border-gold/10 -m-4 rounded-full group-hover:-m-6 transition-all duration-700 pointer-events-none" />
                <div className="relative w-72 h-72 md:w-[450px] md:h-[450px] overflow-hidden rounded-full border-4 border-navy-deep shadow-[0_0_50px_rgba(0,0,0,0.3)]">
                  <img 
                    src={authorPortrait} 
                    alt="Marvin F. Moss" 
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000 scale-100 group-hover:scale-105" 
                  />
                  {/* Subtle Gradient Overlay for depth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/20 to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Section 6: My Life’s Work, Public Service */}
      <section className="section-dark py-24 md:py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="heading-stone mb-6">My Life’s Work, Public Service</h2>
              <GoldRule className="mx-auto max-w-[200px] mb-8" />
              <p className="font-subtitle text-xl text-gold italic max-w-3xl mx-auto mb-10">
                Eighteen years at the center of government, served both policy and people.
              </p>
              <div className="space-y-6 max-w-3xl mx-auto text-center font-body text-stone/80 text-lg leading-relaxed">
                <p>
                  After leaving the Army in 1969, Marvin F. Moss began a long career in public service on Capitol Hill. Started as a legislative assistant in the House of Representatives, he went on to serve in the United States Senate, where he eventually became Chief of Staff and held that role for eighteen years. During this time, he was deeply involved in national, state, and local political efforts and contributed to policy, governance, and public initiatives at multiple levels.
                </p>
                <p>
                  Beyond his formal roles, Moss remained actively engaged in community leadership, demonstrated a consistent commitment to service that extended beyond government institutions. This chapter reflects the breadth of his influence and the responsibility he carried throughout his years in public life.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 7: The Whole Truth — Family */}
      <div className="parchment-inset py-24 md:py-32 border-b border-gold/10">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-16">
              <h2 className="heading-navy mb-6">The Whole Truth — Family</h2>
              <p className="font-subtitle text-xl text-gold-muted italic max-w-3xl mx-auto mb-10">
                A life shaped not only by service, but by identity, relationships, and difficult truths.
              </p>
              <div className="space-y-6 font-body text-lg text-navy-deep/80 leading-relaxed text-center">
                <p>
                  Beyond his military and public service career, Marvin F. Moss reflects on the personal dimensions of his life particularly his identity as a gay man navigated a world where openness carried significant risk. From his early years through adulthood, his relationships, internal conflicts, and moments of self-understanding played a defining role in shaping the person he became.
                </p>
                <p>
                  This chapter explores those experiences with honesty and introspection and reveals the challenges of balancing personal truth with professional responsibility. It offers a deeper look into the emotional and human side of a life, while outwardly defined by achievement, was equally shaped by self-awareness, resilience and the pursuit of authenticity.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Section 8: Frequently Asked */}
      <section className="section-dark py-24 md:py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <h2 className="heading-stone text-center mb-16">Frequently Asked</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="space-y-4">
              {faqItems.map((item, i) => (
                <FaqItem key={i} q={item.q} a={item.a} />
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
