import { Mail, Phone, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import GoldRule from "@/components/GoldRule";

const Contact = () => (
  <Layout>
    <PageBanner
      title="Contact"
      subtitle="For inquiries related to Witness to the American Century and the work of Marvin F. Moss."
    />

    <div className="parchment-inset py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center">
        <ScrollReveal>
          <p className="label-gold text-sm tracking-[0.3em] font-heading uppercase mb-6">Connect</p>
          <h2 className="heading-navy text-4xl md:text-5xl mb-8 tracking-wide">We Are One Message Away</h2>
          <p className="font-body text-lg md:text-xl text-navy-deep/80 leading-relaxed mb-12 max-w-2xl mx-auto">
            For inquiries related to Witness to the American Century, including reader questions, media interest, or general information, please use the details below.
          </p>
        </ScrollReveal>

        <GoldRule className="mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <ScrollReveal delay={0.1}>
            <div className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center group-hover:bg-gold/5 transition-colors duration-500">
                <Mail className="text-gold" size={24} />
              </div>
              <h3 className="font-heading text-xs text-navy-deep tracking-[0.2em] uppercase">Email</h3>
              <a
                href="mailto:mmoss8@centurylink.net"
                className="font-subtitle text-xl text-gold-muted hover:text-gold transition-colors tracking-wide"
              >
                mmoss8@centurylink.net
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <div className="flex flex-col items-center gap-4 group">
              <div className="w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center group-hover:bg-gold/5 transition-colors duration-500">
                <MapPin className="text-gold" size={24} />
              </div>
              <h3 className="font-heading text-xs text-navy-deep tracking-[0.2em] uppercase">Location</h3>
              <p className="font-subtitle text-xl text-navy-deep tracking-wide">Virginia, United States</p>
            </div>
          </ScrollReveal>
        </div>

        <GoldRule className="mb-20" />

        <ScrollReveal delay={0.3}>
          <div className="max-w-2xl mx-auto bg-stone/5 backdrop-blur-sm border border-gold/20 p-8 md:p-16 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-20 h-20 border-t border-l border-gold/30 -m-1" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b border-r border-gold/30 -m-1" />
            
            <h3 className="font-heading text-xl md:text-2xl text-navy-deep tracking-[0.2em] mb-12 uppercase">Send a Message</h3>
            
            <form className="space-y-8 text-left" onSubmit={(e) => e.preventDefault()}>
              <div className="group">
                <label className="font-heading text-[10px] text-navy-deep/50 tracking-[0.2em] block mb-2 uppercase group-focus-within:text-gold transition-colors">Name</label>
                <input
                  type="text"
                  required
                  className="w-full border-b border-gold/20 bg-transparent py-3 font-body text-base text-navy-deep focus:border-gold outline-none transition-all duration-500 placeholder:text-stone/30"
                  placeholder="Enter your name"
                />
              </div>
              <div className="group">
                <label className="font-heading text-[10px] text-navy-deep/50 tracking-[0.2em] block mb-2 uppercase group-focus-within:text-gold transition-colors">Email</label>
                <input
                  type="email"
                  required
                  className="w-full border-b border-gold/20 bg-transparent py-3 font-body text-base text-navy-deep focus:border-gold outline-none transition-all duration-500 placeholder:text-stone/30"
                  placeholder="Enter your email address"
                />
              </div>
              <div className="group">
                <label className="font-heading text-[10px] text-navy-deep/50 tracking-[0.2em] block mb-2 uppercase group-focus-within:text-gold transition-colors">Message</label>
                <textarea
                  rows={4}
                  required
                  className="w-full border-b border-gold/20 bg-transparent py-3 font-body text-base text-navy-deep focus:border-gold outline-none transition-all duration-500 resize-none placeholder:text-stone/30"
                  placeholder="Type your message here"
                />
              </div>
              
              <div className="text-center pt-6">
                <button type="submit" className="btn-gold-solid w-full md:w-auto px-16 py-4 tracking-[0.2em] text-xs uppercase shadow-xl transition-all duration-500 hover:tracking-[0.3em]">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </div>
  </Layout>
);

export default Contact;
