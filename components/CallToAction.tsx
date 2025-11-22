import * as React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Copy, Check, Phone, Mail, Clock } from "lucide-react";

const CallToAction: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "hello@aesthete.dev";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="bg-white text-black relative overflow-hidden pt-32 pb-0"
    >
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 mb-24">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </div>
              <span className="font-mono text-sm font-medium tracking-widest uppercase text-neutral-500">
                Accepting New Projects for Nov '24
              </span>
            </motion.div>

            <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-8">
              BUILD THE <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-800 to-neutral-400">
                EXTRAORDINARY.
              </span>
            </h2>

            <p className="text-xl text-neutral-600 max-w-lg leading-relaxed">
              The gap between your vision and reality is code. We bridge it with
              precision, speed, and taste.
            </p>
          </div>

          <div className="w-full lg:w-auto flex flex-col gap-4 min-w-[350px]">
            <motion.a
              href="tel:+9517431474"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-black text-white p-8 flex items-center justify-between cursor-pointer overflow-hidden"
            >
              <div className="relative z-10 flex flex-col">
                <span className="text-xs font-mono text-neutral-400 uppercase tracking-widest mb-1">
                  Urgent Inquiry
                </span>
                <span className="text-2xl font-bold flex items-center gap-3">
                  <Phone className="w-5 h-5" /> Call Us Now
                </span>
              </div>
              <div className="relative z-10 w-12 h-12 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                <ArrowRight className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
              </div>

              <div className="absolute inset-0 bg-neutral-900 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out origin-bottom"></div>
            </motion.a>

            <motion.button
              onClick={handleCopy}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative bg-white border-2 border-black text-black p-8 flex items-center justify-between cursor-pointer hover:bg-neutral-50 transition-colors"
            >
              <div className="flex flex-col items-start">
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest mb-1">
                  Project Proposal
                </span>
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-2xl font-bold flex items-center gap-3 text-green-600"
                    >
                      <Check className="w-5 h-5" /> Email Copied
                    </motion.span>
                  ) : (
                    <motion.span
                      key="email"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-2xl font-bold flex items-center gap-3"
                    >
                      <Mail className="w-5 h-5" /> {email}
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>
              <div className="w-12 h-12 border border-black/10 flex items-center justify-center group-hover:border-black transition-colors duration-300">
                <Copy className="w-5 h-5 text-neutral-400 group-hover:text-black transition-colors" />
              </div>
            </motion.button>

            <div className="flex items-center gap-4 px-1">
              <div className="flex items-center gap-2 text-xs text-neutral-500 uppercase tracking-wider">
                <Clock className="w-3 h-3" />
                <span>Avg. Response: 15 Mins</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full border-t border-black bg-black text-white py-4 overflow-hidden whitespace-nowrap">
        <motion.div
          className="inline-block text-8xl font-bold uppercase tracking-tighter opacity-20 select-none"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        >
          Let's Build • Let's Build • Let's Build • Let's Build • Let's Build •
          Let's Build • Let's Build • Let's Build •
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
