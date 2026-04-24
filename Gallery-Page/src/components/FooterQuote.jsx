import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function FooterQuote() {
  return (
    <section className="w-full mt-6">
      <div className="max-w-[1400px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-[linear-gradient(90deg,#2563EB,#1D4ED8)] rounded-2xl px-6 sm:px-10 lg:px-16 py-8 flex items-center justify-between overflow-hidden"
        >
          {/* Decorative dots */}
          <div className="absolute right-16 top-1/2 -translate-y-1/2 hidden sm:grid grid-cols-5 gap-1.5 opacity-30">
            {Array.from({ length: 15 }).map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-200" />
            ))}
          </div>

          {/* Left Quote Icon */}
          <Quote className="w-8 h-8 text-white rotate-180 shrink-0" />

          {/* Text */}
          <p className="text-center text-white text-sm sm:text-base lg:text-lg font-medium flex-1 mx-4 sm:mx-8">
            Every picture tells a story, every story builds{" "}
            <span className="font-bold">our legacy.</span>
          </p>

          {/* Right Quote Icon */}
          <Quote className="w-8 h-8 text-white shrink-0" />
        </motion.div>
      </div>
    </section>
  );
}