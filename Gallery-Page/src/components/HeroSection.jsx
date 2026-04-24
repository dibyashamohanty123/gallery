import { motion } from "framer-motion";

export default function HeroSection({ heroImage }) {
  return (
    <section className="w-full bg-[#F8FAFC] py-12">
      <div className="max-w-[1400px] mx-auto px-6 flex flex-col lg:flex-row items-start gap-10">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="flex-1 relative mt-4 lg:mt-0"
        >
          {/* Background Big Text */}
          <h1 className="absolute text-[120px] sm:text-[150px] font-extrabold text-blue-100 opacity-30 -z-10 -top-10">
            GALLERY
          </h1>

          {/* Highlighted Content Box */}
          <div className="bg-white/70 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-md border border-blue-100">

            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-[#2563EB]">
              Gallery
            </h2>

            <p className="mt-4 text-[#475569] text-base sm:text-lg font-medium leading-relaxed">
              Explore moments that inspire,
              <br />
              work that makes an impact.
            </p>

            <div className="mt-5 w-16 h-1.5 bg-[#2563EB] rounded-full" />

          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center lg:justify-end"
        >
          <img
            src={heroImage}
            alt="Gallery hero"
            className="w-full max-w-xl lg:max-w-2xl object-contain drop-shadow-xl"
          />
        </motion.div>

      </div>
    </section>
  );
}