import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-black/60 border-b border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <div className="h-8 w-8 rounded-full bg-gold shadow-glow" />
          <h1 className="text-xl md:text-2xl font-semibold tracking-wide">
            Lux<span className="text-gold">Studio</span>
          </h1>
        </motion.div>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-white/80">
            <li><a href="#services" className="hover:text-gold">Services</a></li>
            <li><a href="#videos" className="hover:text-gold">Videos</a></li>
            <li><a href="#contact" className="hover:text-gold">Contact</a></li>
          </ul>
        </nav>
        <a href="#contact" className="text-sm md:text-base px-4 py-2 rounded-2xl bg-gold text-black font-medium shadow-glow hover:shadow-lg transition">
          Get Quote
        </a>
      </div>
    </header>
  );
}
