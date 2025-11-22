import * as React from "react";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Testimonial } from "../types";

const testimonials: Testimonial[] = [
  {
    id: 1,
    text: "They didn't just build a website; they built a brand experience. The attention to detail is unlike anything I've seen in this price range.",
    author: "Jonathan Reef",
    company: "CEO, ReefDigital",
  },
  {
    id: 2,
    text: "Fast. Efficient. Beautiful. The codebase is so clean our internal team picked it up in a day. Highly recommended.",
    author: "Elena K.",
    company: "CTO, StartUp Inc.",
  },
  {
    id: 3,
    text: "Our conversion rates doubled after the redesign. The 'tasteful' aesthetic they promise is exactly what they deliver.",
    author: "Marcus T.",
    company: "Director, ArtFlow",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-5xl font-bold tracking-tighter leading-none mb-8">
            WHAT <br />
            THEY <br />
            SAY.
          </h2>
          <div className="w-24 h-1 bg-white mb-8"></div>
          <p className="text-neutral-400 max-w-sm">
            We let our work—and our partners—do the talking. Here is honest
            feedback from real collaborations.
          </p>
        </div>

        <div className="space-y-12">
          {testimonials.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="border-l-2 border-neutral-800 pl-8 hover:border-white transition-colors duration-500"
            >
              <Quote className="w-8 h-8 text-neutral-700 mb-4" />
              <p className="text-xl md:text-2xl font-light leading-relaxed mb-6">
                "{t.text}"
              </p>
              <div>
                <div className="font-bold text-lg">{t.author}</div>
                <div className="text-sm text-neutral-500 font-mono">
                  {t.company}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
