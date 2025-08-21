import Header from "@/components/Header";
import Services from "@/components/Services";
import VideoSection from "@/components/VideoSection";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="text-white">
      <Header />

      {/* Hero */}
      <section className="relative pt-20 md:pt-28 pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Dark. Elegant. <span className="text-gold">High-Impact</span> Web & Video.
              </h1>
              <p className="mt-4 text-white/70">
                A premium dark theme landing page with locked, admin-only videos — built on Next.js & Tailwind.
              </p>
              <div className="mt-6 flex items-center gap-3">
                <a href="#videos" className="px-5 py-3 rounded-2xl bg-gold text-black font-medium hover:shadow-glow transition">View Videos</a>
                <a href="#services" className="px-5 py-3 rounded-2xl border border-white/10 hover:bg-white/5 transition">Our Services</a>
              </div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-white/10 bg-neutral-950 p-3"
            >
              <video
                className="rounded-xl w-full h-full object-cover"
                src="/videos/intro.mp4"
                autoPlay
                muted
                loop
                playsInline
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Services />
      <VideoSection />

      {/* Contact */}
      <section id="contact" className="py-16 md:py-24 border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Contact <span className="text-gold">Us</span></h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input className="rounded-xl bg-neutral-900 border border-white/10 px-4 py-3 outline-none focus:border-gold" placeholder="Full Name" />
            <input className="rounded-xl bg-neutral-900 border border-white/10 px-4 py-3 outline-none focus:border-gold" placeholder="Email" type="email" />
            <textarea className="md:col-span-2 rounded-xl bg-neutral-900 border border-white/10 px-4 py-3 outline-none focus:border-gold" placeholder="Message" rows={5} />
            <div className="md:col-span-2">
              <button className="px-5 py-3 rounded-2xl bg-gold text-black font-medium hover:shadow-glow transition">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="py-8 border-t border-white/10 text-center text-white/60">
        © {new Date().getFullYear()} LuxStudio. All rights reserved.
      </footer>
    </main>
  );
}
