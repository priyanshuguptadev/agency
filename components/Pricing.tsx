import * as React from "react";
import { useState } from "react";
import { Check, ArrowRight, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { PricingPlan } from "../types";

const plans: PricingPlan[] = [
  {
    name: "Standard",
    price: "₹7,999",
    features: [
      "Single Page App",
      "Responsive Design",
      "Basic SEO",
      "1 Week Support",
      "Contact Form",
    ],
  },
  {
    name: "Premium",
    price: "₹19,999",
    features: [
      "Multi-page System",
      "CMS Integration",
      "Advanced SEO",
      "Priority Support",
      "Analytics Dashboard",
      "Performance Optimization",
    ],
    isPremium: true,
  },
  {
    name: "Custom",
    price: "Let's Talk",
    features: [
      "Enterprise Architecture",
      "SaaS Development",
      "Dedicated Team",
      "24/7 SLA Support",
      "Custom API Integration",
      "Security Audits",
    ],
  },
];

const Pricing: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section id="pricing" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4">
              INVEST IN <br />
              <span className="text-neutral-500">EXCELLENCE.</span>
            </h2>
            <p className="text-neutral-400 max-w-md border-l border-neutral-800 pl-4">
              Transparent pricing packages tailored for scale. No hidden fees,
              just pixel-perfect delivery.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm font-mono text-neutral-500">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            AVAILABLE FOR Q4 BOOKINGS
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {plans.map((plan, idx) => {
            const isHovered = hoveredIndex === idx;
            const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className={`
                  relative p-8 md:p-10 border transition-all duration-500 group flex flex-col h-full
                  ${
                    plan.isPremium
                      ? "border-white/40 bg-neutral-900/20"
                      : "border-white/10 bg-black"
                  }
                  ${
                    isDimmed
                      ? "opacity-50 scale-[0.98] blur-[1px]"
                      : "opacity-100 scale-100 blur-0"
                  }
                  hover:border-white hover:shadow-[0_0_30px_rgba(255,255,255,0.05)]
                `}
              >
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ top: "-100%" }}
                      animate={{ top: "200%" }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                      className="absolute left-0 w-full h-32 bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none z-0"
                    />
                  )}
                </AnimatePresence>
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/0 group-hover:border-white transition-colors duration-300"></div>
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/0 group-hover:border-white transition-colors duration-300"></div>
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/0 group-hover:border-white transition-colors duration-300"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/0 group-hover:border-white transition-colors duration-300"></div>

                {plan.isPremium && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-4 py-1 uppercase tracking-widest border border-white shadow-[0_0_15px_rgba(255,255,255,0.3)] flex items-center gap-2">
                    <Zap className="w-3 h-3 fill-black" /> Best Value
                  </div>
                )}

                <div className="mb-8 relative z-10">
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500 mb-2 group-hover:text-white transition-colors">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-1">
                    <span
                      className={`text-4xl md:text-5xl font-bold tracking-tighter transition-colors duration-300 ${
                        isHovered ? "text-white" : "text-neutral-200"
                      }`}
                    >
                      {plan.price}
                    </span>
                    {plan.price !== "Let's Talk" && (
                      <span className="text-neutral-600 font-mono text-xs">
                        /PROJECT
                      </span>
                    )}
                  </div>
                </div>
                <div className="w-full h-px bg-neutral-800 group-hover:bg-neutral-700 transition-colors mb-8"></div>

                <ul className="space-y-5 mb-10 flex-grow relative z-10">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 group/item">
                      <div
                        className={`
                        w-5 h-5 border border-neutral-700 flex items-center justify-center shrink-0 transition-colors duration-300
                        ${
                          isHovered
                            ? "bg-white/10 border-white"
                            : "bg-transparent"
                        }
                      `}
                      >
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-sm text-neutral-400 group-hover/item:text-white transition-colors">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="relative z-10 mt-auto">
                  <button
                    className={`
                    w-full py-4 px-6 text-sm font-bold uppercase tracking-widest transition-all duration-300 relative overflow-hidden group/btn
                    ${
                      plan.isPremium
                        ? "bg-white text-black hover:bg-neutral-200"
                        : "bg-transparent border border-white/20 text-white hover:border-white hover:bg-white hover:text-black"
                    }
                  `}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {plan.isPremium ? "Start Now" : "Select Plan"}
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
                    </span>
                  </button>
                  <p className="text-center text-[10px] text-neutral-600 uppercase tracking-wider mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    No hidden fees • 100% Ownership
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Pricing;
