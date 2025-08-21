import { motion } from "framer-motion";

const items = [
  {
    title: "Brand Identity",
    text: "Logos, guidelines, and visual systems that shine on dark themes."
  },
  {
    title: "Web Experiences",
    text: "Next.js sites with blazing speed, SEO, and modern animations."
  },
  {
    title: "Video Production",
    text: "Cinematic edits, reels, and promo videos with premium polish."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold mb-10 md:mb-14"
        >
          Our <span className="text-gold">Services</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {items.map((it, idx) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl bg-neutral-900 border border-white/10 p-6 md:p-8 hover:-translate-y-1 hover:shadow-glow transition"
            >
              <h3 className="text-xl md:text-2xl font-semibold mb-2">{it.title}</h3>
              <p className="text-white/70">{it.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
