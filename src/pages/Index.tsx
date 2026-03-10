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
import iconCapitol from "@/assets/icon-capitol.png";
import iconQuill from "@/assets/icon-quill.png";
import iconHeart from "@/assets/icon-heart.png";

const chapters = [
  { icon: iconMilitary, title: "THE CHALLENGE", sub: "West Point", path: "/west-point", text: "Where a boy became a soldier and a soldier began to think. The crucible of honor, discipline, and independent thought that shaped everything." },
  { icon: iconCompass, title: "THE TRUTH ABOUT THE WAR", sub: "Vietnam", path: "/vietnam", text: "He went because duty demanded it. He returned forever changed — carrying truths that would define his understanding of America." },
  { icon: iconCapitol, title: "FROM COLLEGIALITY TO INDIVIDUALISM", sub: "America", path: "/america", text: "Watching a great democracy wrestle with its own identity. The story of a nation moving from shared purpose to fragmentation." },
  { icon: iconQuill, title: "MY LIFE'S WORK", sub: "Public Service", text: "Eighteen years at the side of power, in service of the people. From the Senate halls to the communities that needed him most." },
  { icon: iconHeart, title: "THE WHOLE TRUTH", sub: "Family", text: "The most personal truth of an extraordinary life. Identity, courage, acceptance, and the love that sustained it all." },
];

const timelineEvents = [
  { year: "1937", text: "Born in Hagerstown, Maryland" },
  { year: "1955", text: "Enters West Point Military Academy" },
  { year: "1960s", text: "Travels across sub-Saharan Africa" },
  { year: "1967", text: "Briefing officer for Secretary McNamara" },
  { year: "1969", text: "Departs Vietnam; Leaves the Army" },
  { year: "1970s", text: "Enters Washington Politics" },
  { year: "18 Years", text: "Chief of Staff, U.S. Senate" },
  { year: "Present", text: "Author & Witness to History" },
];

const faqItems = [
  { q: "What is this memoir about?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
  { q: "Who is Marvin F. Moss?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
  { q: "Where can I get the book?", a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
];

const FaqItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gold/20">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-5 text-left">
        <span className="font-subtitle text-lg text-stone">{q}</span>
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
            <p className="font-body text-stone/70 pb-5 pr-8">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Index = () => {
  return (
    <Layout>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroLandscape})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto pt-20">
          <ScrollReveal>
            <GoldRule className="mb-6" />
            <p className="font-heading text-xs md:text-sm text-gold tracking-[0.08em] mb-2">
              MARVIN F. MOSS PRESENTS
            </p>
            <GoldRule className="mb-8" />
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-stone tracking-[0.04em] leading-tight mb-6">
              WITNESS TO THE AMERICAN CENTURY
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={0.4}>
            <p className="font-subtitle text-xl md:text-2xl text-gold italic mb-6">
              A Look Back — "An Unexpected Life Well Lived"
            </p>
            <GoldRule className="mb-8" />
            <p className="font-body text-lg text-stone/80 max-w-xl mx-auto mb-10 leading-relaxed">
              From the hallowed halls of West Point to the corridors of the United States Senate, one man's 
              extraordinary journey through eight decades of American history.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.6}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/about" className="btn-gold-outline">
                Explore His Story
              </Link>
              <Link to="/book-platforms" className="btn-gold-solid">
                Get the Book
              </Link>
            </div>
          </ScrollReveal>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
          <ChevronDown className="text-gold" size={28} />
        </div>
      </section>

      {/* BOOK SHOWCASE */}
      <div className="parchment-inset my-0">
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
            <p className="label-gold text-sm mb-3">The Memoir</p>
            <h2 className="heading-navy mb-6">
              One Man. Eight Decades.<br />One American Century.
            </h2>
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <blockquote className="border-l-2 border-gold pl-6 my-8">
              <p className="font-subtitle text-xl md:text-2xl text-gold-muted italic leading-relaxed">
                "I was not supposed to have this life.<br />
                But I did — and what a life it was."
              </p>
            </blockquote>
            <Link to="/about" className="font-heading text-sm text-gold tracking-[0.08em] hover:text-gold-muted transition-colors">
              Read the Full Story →
            </Link>
          </ScrollReveal>
        </div>
      </div>

      {/* FIVE CHAPTERS */}
      <section className="section-dark py-20 md:py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12 md:mb-16">
              <p className="label-gold text-sm mb-3">INSIDE THE BOOK</p>
              <h2 className="heading-stone">Five Lives Within One Life</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6">
            {chapters.map((ch, i) => (
              <ScrollReveal key={ch.sub} delay={i * 0.15}>
                <div className="chapter-card h-full flex flex-col">
                  <img src={ch.icon} alt={ch.sub} className="w-14 h-14 mb-4 object-contain" />
                  <h3 className="font-heading text-xs text-stone tracking-[0.06em] mb-1">{ch.title}</h3>
                  <p className="font-subtitle text-sm text-gold italic mb-3">{ch.sub}</p>
                  <p className="font-body text-sm text-stone/60 flex-1 mb-4">{ch.text}</p>
                  {ch.path ? (
                    <Link to={ch.path} className="font-heading text-xs text-gold tracking-[0.08em] hover:text-gold-muted transition-colors">
                      Read More →
                    </Link>
                  ) : (
                    <span className="font-heading text-xs text-gold/40 tracking-[0.08em]">Coming Soon</span>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="section-dark py-16 md:py-24 px-6 overflow-x-auto">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <p className="label-gold text-sm text-center mb-12">A LIFE IN TIME</p>
          </ScrollReveal>
          <div className="relative min-w-[800px]">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gold/40" />
            <div className="flex justify-between relative">
              {timelineEvents.map((ev, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="flex flex-col items-center text-center w-24 relative">
                    <p className="font-body text-xs text-stone/60 mb-8 h-10 flex items-end justify-center">{ev.text}</p>
                    <div className="w-3 h-3 bg-gold rounded-full border-2 border-navy-deep z-10" />
                    <p className="font-heading text-xs text-gold tracking-wider mt-3">{ev.year}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section className="section-deep py-20 md:py-32 px-6">
        <ScrollReveal>
          <blockquote className="quote-gold max-w-3xl mx-auto">
            "The 1960s didn't just change America.<br />
            They changed me — forever."
          </blockquote>
          <p className="text-center font-body text-sm text-stone/50 mt-6">— Marvin F. Moss</p>
        </ScrollReveal>
      </section>

      {/* ABOUT TEASER */}
      <div className="parchment-inset">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <p className="label-gold text-sm mb-3">ABOUT THE AUTHOR</p>
            <h2 className="heading-navy mb-6">Soldier. Statesman. Witness.</h2>
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-8">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
            </p>
            <Link to="/about" className="btn-gold-outline">
              Read Full Biography →
            </Link>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex justify-center">
              <div className="border border-gold/40 p-1">
                <img src={authorPortrait} alt="Marvin F. Moss" className="w-72 md:w-80 aspect-square object-cover" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* PUBLIC SERVICE SECTION */}
      <section className="section-dark py-20 md:py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="label-gold text-sm mb-3">CHAPTER FOUR</p>
              <h2 className="heading-stone mb-4">My Life's Work — Public Service</h2>
              <p className="font-subtitle text-lg text-gold italic">
                Eighteen years at the side of power, in service of the people.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="font-body text-stone/70 leading-relaxed mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="font-body text-stone/70 leading-relaxed">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
                </p>
              </div>
              <div className="border border-gold/30 p-6">
                <h3 className="font-heading text-xs text-stone tracking-[0.06em] mb-4">KEY THEMES</h3>
                <div className="flex flex-wrap gap-3">
                  {["Legislation", "Senate", "Democratic Values", "Legacy"].map((theme) => (
                    <span key={theme} className="font-body text-sm text-gold border border-gold/30 px-3 py-1">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAMILY SECTION */}
      <div className="parchment-inset">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12">
              <p className="label-gold text-sm mb-3">CHAPTER FIVE</p>
              <h2 className="heading-navy mb-4">The Whole Truth — Family</h2>
              <p className="font-subtitle text-lg text-gold-muted italic">
                The most personal truth of an extraordinary life.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-4">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                </p>
                <p className="font-body text-lg text-navy-deep/80 leading-relaxed">
                  Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                </p>
              </div>
              <div className="border border-gold/30 p-6">
                <h3 className="font-heading text-xs text-navy-deep tracking-[0.06em] mb-4">KEY THEMES</h3>
                <div className="flex flex-wrap gap-3">
                  {["Identity", "Courage", "Acceptance", "Love"].map((theme) => (
                    <span key={theme} className="font-body text-sm text-gold-muted border border-gold/30 px-3 py-1">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* FAQ SECTION */}
      <section className="section-dark py-20 md:py-28 px-6">
        <div className="max-w-2xl mx-auto">
          <ScrollReveal>
            <p className="label-gold text-sm text-center mb-3">COMMON QUESTIONS</p>
            <h2 className="heading-stone text-center mb-10">Frequently Asked</h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            {faqItems.map((item, i) => (
              <FaqItem key={i} q={item.q} a={item.a} />
            ))}
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
