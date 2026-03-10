import { Mail, Phone, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";
import GoldRule from "@/components/GoldRule";

const Contact = () => (
  <Layout>
    <PageBanner
      title="Contact"
      subtitle="Reach out to Marvin F. Moss."
    />

    <div className="parchment-inset">
      <div className="max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <p className="label-gold text-sm mb-3">GET IN TOUCH</p>
          <h2 className="heading-navy mb-8">We'd Love to Hear From You</h2>
          <p className="font-body text-lg text-navy-deep/80 leading-relaxed mb-10">
            Whether you're a reader, journalist, book club organizer, or event planner — feel free to reach out. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </ScrollReveal>

        <GoldRule className="mb-10" />

        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center">
                <Mail className="text-gold" size={22} />
              </div>
              <h3 className="font-heading text-xs text-navy-deep tracking-[0.06em]">EMAIL</h3>
              <a
                href="mailto:mmoss8@centurylink.net"
                className="font-body text-sm text-gold-muted hover:text-gold transition-colors"
              >
                mmoss8@centurylink.net
              </a>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center">
                <Phone className="text-gold" size={22} />
              </div>
              <h3 className="font-heading text-xs text-navy-deep tracking-[0.06em]">PHONE</h3>
              <p className="font-body text-sm text-navy-deep/70">434-906-6168</p>
            </div>

            <div className="flex flex-col items-center gap-3">
              <div className="w-14 h-14 rounded-full border border-gold/40 flex items-center justify-center">
                <MapPin className="text-gold" size={22} />
              </div>
              <h3 className="font-heading text-xs text-navy-deep tracking-[0.06em]">LOCATION</h3>
              <p className="font-body text-sm text-navy-deep/70">Virginia, United States</p>
            </div>
          </div>
        </ScrollReveal>

        <GoldRule className="mt-10 mb-10" />

        <ScrollReveal delay={0.3}>
          <div className="border border-gold/30 p-8 md:p-12">
            <h3 className="font-heading text-sm text-navy-deep tracking-[0.06em] mb-6">SEND A MESSAGE</h3>
            <form className="space-y-5 text-left" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="font-heading text-xs text-navy-deep/70 tracking-[0.06em] block mb-1">NAME</label>
                <input
                  type="text"
                  className="w-full border border-gold/30 bg-transparent px-4 py-3 font-body text-sm text-navy-deep focus:border-gold outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-heading text-xs text-navy-deep/70 tracking-[0.06em] block mb-1">EMAIL</label>
                <input
                  type="email"
                  className="w-full border border-gold/30 bg-transparent px-4 py-3 font-body text-sm text-navy-deep focus:border-gold outline-none transition-colors"
                  placeholder="Your email address"
                />
              </div>
              <div>
                <label className="font-heading text-xs text-navy-deep/70 tracking-[0.06em] block mb-1">MESSAGE</label>
                <textarea
                  rows={5}
                  className="w-full border border-gold/30 bg-transparent px-4 py-3 font-body text-sm text-navy-deep focus:border-gold outline-none transition-colors resize-none"
                  placeholder="Your message"
                />
              </div>
              <div className="text-center">
                <button type="submit" className="btn-gold-solid">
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
