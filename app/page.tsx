import Hero from "../components/Hero";
import ServiceCard from "../components/ServiceCard";
import TestimonialCarousel from "../components/TestimonialCarousel";
import { services, partners } from "../lib/mockData";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8">
            {services.map((s) => (
              <ServiceCard key={s.id} {...s} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel />

      {/* Partners */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h3 className="text-center text-xl font-medium mb-8 text-gray-500">Trusted by students at</h3>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-8 opacity-75">
            {partners.map((p, i) => (
              <div key={i} className="font-semibold text-xl text-oxford">{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-oxford text-white py-20 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-6">Ready to Study Abroad?</h2>
          <p className="text-xl mb-10">Book your FREE consultation today</p>
          <a href="/contact" className="inline-block oxford-btn text-lg">Book Free Consultation →</a>
        </div>
      </section>
    </>
  );
}