import * as React from "react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  RefreshCw,
  Star,
  MoreVertical,
  Lock,
  Plus,
  Minus,
  Square,
  X,
} from "lucide-react";

const websites = [
  {
    id: "ecommerce",
    title: "Shopify Store",
    url: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=2000&q=80",
    domain: "store.fashion.com",
  },
  {
    id: "portfolio",
    title: "John Doe",
    url: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=2000&q=80",
    domain: "johndoe.design",
  },
  {
    id: "movie",
    title: "CineDB",
    url: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&w=2000&q=80",
    domain: "cinedb.io/watch",
  },
  {
    id: "saas",
    title: "Analytics",
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=2000&q=80",
    domain: "app.analytics.ai",
  },
];

const Hero: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % websites.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="work"
      className="min-h-screen pt-24 flex flex-col lg:flex-row overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      <div className="flex-1 flex flex-col justify-center px-6 lg:px-16 py-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl lg:text-7xl font-bold leading-[0.9] tracking-tighter mb-8">
            SHIPPING <br />
            <span className="text-neutral-500">FASTER,</span> <br />
            BETTER, & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-neutral-500">
              MAINTAINABLE.
            </span>
          </h1>
          <p className="text-lg text-neutral-400 max-w-md mb-10 leading-relaxed">
            We craft digital experiences that define brands. No bloat, just
            pixel-perfect code and fluid interactions.
          </p>

          <motion.button
            whileHover={{ scale: 1.02, x: 5 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-3 bg-white text-black px-8 py-4 font-bold text-lg tracking-wide uppercase w-fit shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] transition-shadow"
          >
            Start Project
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </motion.div>
      </div>
      <div className="flex-1 flex items-center justify-center p-4 lg:p-16 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-blue-900/20 blur-[100px] rounded-full pointer-events-none"></div>

        <motion.div
          className="w-full max-w-2xl bg-[#202124] rounded-lg border border-neutral-800 overflow-hidden shadow-2xl relative"
          initial={{ opacity: 0, y: 40, rotateX: 10 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          style={{ perspective: 1000 }}
        >
          <div className="bg-[#202124] flex items-end pr-2 pt-2 overflow-hidden relative select-none">
            <div className="flex-1 flex items-end pl-2 overflow-hidden">
              {websites.map((site, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <motion.div
                    key={site.id}
                    layout
                    onClick={() => setCurrentIndex(idx)}
                    className={`
                        group relative px-4 py-2 text-xs max-w-[160px] min-w-[100px] flex-1 cursor-pointer transition-all duration-200
                        rounded-t-lg flex items-center gap-2
                        ${
                          isActive
                            ? "bg-[#35363A] text-white z-10"
                            : "bg-transparent text-neutral-400 hover:bg-[#292a2d]"
                        }
                        `}
                  >
                    <img
                      src={`https://www.google.com/s2/favicons?domain=${site.domain}`}
                      className={`w-3.5 h-3.5 ${
                        isActive ? "" : "opacity-60 grayscale"
                      }`}
                      alt=""
                    />
                    <span className="truncate flex-1 font-medium">
                      {site.title}
                    </span>

                    <div
                      className={`w-4 h-4 rounded-full flex items-center justify-center ${
                        isActive
                          ? "hover:bg-white/20"
                          : "opacity-0 group-hover:opacity-100 hover:bg-white/10"
                      }`}
                    >
                      <X className="w-2.5 h-2.5" />
                    </div>

                    {!isActive && idx !== currentIndex - 1 && (
                      <div className="absolute right-0 top-2 bottom-2 w-[1px] bg-neutral-700/50"></div>
                    )}
                  </motion.div>
                );
              })}
              <div className="p-2 ml-1 text-neutral-400 hover:text-white hover:bg-neutral-700 rounded-full cursor-pointer transition-colors">
                <Plus className="w-4 h-4" />
              </div>
            </div>

            <div className="flex items-center h-full pb-2 pl-4 gap-1">
              <div className="p-2 hover:bg-white/10 transition-colors rounded-sm cursor-pointer text-neutral-400 hover:text-white">
                <Minus className="w-4 h-4" />
              </div>
              <div className="p-2 hover:bg-white/10 transition-colors rounded-sm cursor-pointer text-neutral-400 hover:text-white">
                <Square className="w-3 h-3" />
              </div>
              <div className="p-2 hover:bg-red-500 hover:text-white transition-colors rounded-sm cursor-pointer text-neutral-400">
                <X className="w-4 h-4" />
              </div>
            </div>
          </div>
          <div className="bg-[#35363A] border-b border-neutral-700 p-2 flex items-center gap-3">
            <div className="flex gap-3 text-neutral-400 pl-1">
              <ArrowRight className="w-4 h-4 rotate-180 cursor-pointer hover:text-white transition-colors" />
              <ArrowRight className="w-4 h-4 cursor-pointer hover:text-white opacity-50" />
              <RefreshCw className="w-3.5 h-3.5 cursor-pointer hover:text-white transition-colors hover:rotate-180 duration-500" />
            </div>

            <div className="flex-1 bg-[#202124] rounded-full h-7 flex items-center px-4 text-xs text-neutral-300 border border-transparent hover:border-neutral-600 transition-colors relative group cursor-text">
              <Lock className="w-3 h-3 mr-2 text-neutral-500 group-hover:text-green-500 transition-colors" />
              <span className="text-neutral-500">https://</span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentIndex}
                  initial={{ opacity: 0, x: 5 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="ml-0.5 text-white"
                >
                  {websites[currentIndex].domain}
                </motion.span>
              </AnimatePresence>
              <div className="absolute right-3 flex gap-2">
                <Star className="w-3.5 h-3.5 text-neutral-500 hover:text-blue-400 cursor-pointer" />
              </div>
            </div>

            <div className="pr-2 text-neutral-400">
              <MoreVertical className="w-4 h-4 cursor-pointer hover:text-white" />
            </div>
          </div>

          <div className="bg-[#35363A] border-b border-neutral-700 px-3 py-1.5 flex gap-4 text-[10px] text-neutral-400 overflow-hidden">
            <div className="flex items-center gap-1 hover:bg-white/10 px-2 rounded-full cursor-pointer transition-colors">
              <img
                src="https://www.google.com/s2/favicons?domain=github.com"
                className="w-3 h-3 opacity-60"
                alt=""
              />
              <span>GitHub</span>
            </div>
            <div className="flex items-center gap-1 hover:bg-white/10 px-2 rounded-full cursor-pointer transition-colors">
              <img
                src="https://www.google.com/s2/favicons?domain=figma.com"
                className="w-3 h-3 opacity-60"
                alt=""
              />
              <span>Figma</span>
            </div>
            <div className="flex items-center gap-1 hover:bg-white/10 px-2 rounded-full cursor-pointer transition-colors">
              <img
                src="https://www.google.com/s2/favicons?domain=stackoverflow.com"
                className="w-3 h-3 opacity-60"
                alt=""
              />
              <span>StackOverflow</span>
            </div>
          </div>

          <div className="relative aspect-[16/10] bg-[#202124] overflow-hidden group">
            <AnimatePresence mode="wait">
              <motion.img
                key={currentIndex}
                src={websites[currentIndex].url}
                alt={websites[currentIndex].title}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>

            <motion.div
              key={`scan-${currentIndex}`}
              initial={{ top: "-10%", opacity: 1 }}
              animate={{ top: "120%", opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute left-0 w-full h-20 bg-gradient-to-b from-transparent via-white/10 to-transparent pointer-events-none z-10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
