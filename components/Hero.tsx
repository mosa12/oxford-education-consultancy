"use client";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/id/1015/2000/1200')] bg-cover bg-center opacity-70"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 text-center text-white px-6 max-w-4xl">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-7xl font-bold leading-tight mb-6"
        >
          Your Gateway to <span className="text-accent">Global Education</span>
        </motion.h1>
        <p className="text-2xl md:text-3xl mb-12">Expert guidance for UK, USA, Canada, Australia & more</p>
        <a href="/contact" className="inline-block oxford-btn text-xl px-12 py-5">Book Free Consultation</a>
      </div>
    </section>
  );
}