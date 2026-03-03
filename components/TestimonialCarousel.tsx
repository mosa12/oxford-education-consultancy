"use client";
import { useEffect, useState } from "react";
import { testimonials } from "../lib/mockData";

export default function TestimonialCarousel() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 bg-oxford text-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold mb-12">Student Success Stories</h2>
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-12 min-h-[320px] flex flex-col items-center justify-center">
          <img src={testimonials[current].img} className="w-24 h-24 rounded-full border-4 border-white mb-6" alt="" />
          <p className="text-2xl italic mb-8">“{testimonials[current].quote}”</p>
          <p className="font-semibold">{testimonials[current].name} — {testimonials[current].country}</p>
        </div>
      </div>
    </section>
  );
}