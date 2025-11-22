import * as React from "react";
import { motion } from "framer-motion";

const WebDesignVisual = () => (
  <div className="w-full h-full min-h-[120px] bg-neutral-900/50 border border-neutral-800 p-3 relative overflow-hidden group-hover:border-neutral-600 transition-colors">
    <motion.div className="w-full h-2 bg-neutral-700 mb-2 rounded-sm" layout />
    <div className="flex gap-2 h-full">
      <motion.div
        className="w-1/4 h-24 bg-neutral-800 rounded-sm"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
      <motion.div className="w-3/4 h-24 bg-neutral-800 rounded-sm flex flex-col gap-2 p-2">
        <motion.div className="w-full h-16 bg-neutral-700/50 rounded-sm" />
        <div className="flex gap-2">
          <div className="w-1/2 h-2 bg-neutral-700/50 rounded-sm" />
          <div className="w-1/2 h-2 bg-neutral-700/50 rounded-sm" />
        </div>
      </motion.div>
    </div>
    <motion.div
      className="absolute w-3 h-3 z-10 pointer-events-none"
      animate={{ x: [20, 100, 60, 20], y: [20, 60, 80, 20] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="white"
        className="w-full h-full drop-shadow-lg"
      >
        <path d="M3 3L10.07 19.97L12.58 12.58L19.97 10.07L3 3Z" />
      </svg>
    </motion.div>
  </div>
);

const WebDevVisual = () => (
  <div className="font-mono text-[10px] leading-relaxed p-3 bg-[#1e1e1e] text-neutral-400 w-full h-full border-l-2 border-neutral-700 relative overflow-hidden group-hover:bg-[#252525] transition-colors">
    <div className="absolute top-0 right-0 p-1 opacity-20 font-bold text-4xl select-none">
      {"</>"}
    </div>
    <div>
      <span className="text-purple-400">const</span>{" "}
      <span className="text-blue-400">ship</span> ={" "}
      <span className="text-yellow-400">async</span> (){" "}
      <span className="text-purple-400">=&gt;</span> {"{"}
    </div>
    <div className="pl-4 border-l border-neutral-700 ml-1 my-1">
      <span className="text-purple-400">await</span>{" "}
      <span className="text-blue-400">build</span>(
      <span className="text-green-400">"rocket"</span>);
    </div>
    <div className="pl-4 border-l border-neutral-700 ml-1">
      <span className="text-purple-400">return</span>{" "}
      <span className="text-green-400">&lt;Launch /&gt;</span>;
    </div>
    <div>{"}"}</div>
    <motion.div
      animate={{ opacity: [0, 1, 0] }}
      transition={{ duration: 0.8, repeat: Infinity }}
      className="w-2 h-3 bg-white inline-block ml-1 align-middle"
    />
  </div>
);

const SupportVisual = () => (
  <div className="w-full h-full flex items-center justify-center relative">
    <div className="absolute inset-0 flex items-center justify-center">
      <motion.div
        className="w-12 h-12 border border-green-500/20 rounded-full"
        animate={{ scale: [1, 2.5], opacity: [0.8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="w-12 h-12 border border-green-500/20 rounded-full absolute"
        animate={{ scale: [1, 2], opacity: [0.8, 0] }}
        transition={{ duration: 2, delay: 0.5, repeat: Infinity }}
      />
    </div>
    <div className="relative z-10 flex flex-col items-center gap-2">
      <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e] animate-pulse"></div>
      <span className="text-[9px] font-mono text-green-500 uppercase tracking-widest bg-green-500/10 px-2 py-0.5 rounded-full">
        Online
      </span>
    </div>
  </div>
);

const ResponsiveVisual = () => (
  <div className="w-full h-full flex items-center justify-center py-4">
    <motion.div
      animate={{ width: ["100%", "40%", "100%"] }}
      transition={{
        duration: 6,
        ease: "easeInOut",
        repeat: Infinity,
        repeatDelay: 0.5,
      }}
      className="h-16 border-x-2 border-t-2 border-neutral-700 border-b-4 border-b-neutral-600 bg-neutral-800 mx-auto relative flex flex-col items-center pt-2 gap-1 overflow-hidden rounded-t-md"
    >
      <div className="w-1/3 h-0.5 bg-neutral-600 rounded-full mb-1" />
      <div className="w-full flex-1 grid grid-cols-2 gap-1 px-1">
        <div className="bg-neutral-700/50 rounded-sm" />
        <div className="bg-neutral-700/50 rounded-sm" />
      </div>
    </motion.div>
  </div>
);

const ContentVisual = () => (
  <div className="w-full h-full flex flex-col justify-center gap-2 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
    {[1, 2, 3].map((i) => (
      <motion.div
        key={i}
        className="h-1.5 bg-neutral-700 rounded-full"
        initial={{ width: "10%" }}
        whileInView={{ width: [`10%`, `${Math.random() * 40 + 40}%`] }}
        transition={{ duration: 1.5, delay: i * 0.1 }}
        viewport={{ once: false }}
      />
    ))}
    <motion.div
      className="h-1.5 bg-neutral-500 rounded-full"
      initial={{ width: "0%" }}
      whileInView={{ width: "40%" }}
      transition={{ duration: 1, delay: 0.5 }}
    />
  </div>
);

const LogoVisual = () => (
  <div className="w-full h-full flex items-center justify-center">
    <motion.div
      className="w-12 h-12 border-2 border-white relative"
      animate={{ rotate: 360 }}
      transition={{ duration: 10, ease: "linear", repeat: Infinity }}
    >
      <motion.div
        className="absolute inset-0 bg-white mix-blend-difference"
        animate={{ scale: [0.2, 0.8, 0.2], borderRadius: ["0%", "50%", "0%"] }}
        transition={{ duration: 4, ease: "easeInOut", repeat: Infinity }}
      />
    </motion.div>
  </div>
);

const ServicesBento: React.FC = () => {
  return (
    <section id="services" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
          OUR EXPERTISE.
        </h2>
        <div className="h-1 w-20 bg-white"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-1 border border-white/10 bg-white/5 p-1">
        <motion.div
          whileHover={{ backgroundColor: "#171717" }}
          className="md:col-span-2 md:row-span-2 bg-black border border-white/5 p-8 flex flex-col justify-between group relative overflow-hidden"
        >
          <div className="absolute top-4 right-4 w-40 h-40 opacity-80 group-hover:scale-110 transition-transform duration-700 ease-out">
            <WebDesignVisual />
          </div>
          <div className="mt-32 md:mt-0 relative z-10">
            <h3 className="text-3xl font-bold mb-2 text-white">Web Design</h3>
            <p className="text-sm text-neutral-400 group-hover:text-neutral-300 max-w-xs transition-colors">
              Aesthetic, functional, and minimal interfaces that convert
              visitors into loyal customers.
            </p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ backgroundColor: "#171717" }}
          className="md:col-span-2 bg-black border border-white/5 p-6 flex items-center gap-6 group relative overflow-hidden"
        >
          <div className="w-32 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
            <WebDevVisual />
          </div>
          <div className="relative z-10">
            <h3 className="text-xl font-bold text-white">Web Development</h3>
            <p className="text-xs text-neutral-400 mt-1 group-hover:text-white transition-colors">
              Clean code. Scalable architecture. React, Next.js, Node.
            </p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ backgroundColor: "#171717" }}
          className="md:col-span-1 bg-black border border-white/5 p-6 flex flex-col justify-between group min-h-[160px]"
        >
          <div className="h-16 w-full mb-2 flex items-center justify-center">
            <SupportVisual />
          </div>
          <h3 className="text-lg font-bold text-white">24/7 Support</h3>
        </motion.div>

        <motion.div
          whileHover={{ backgroundColor: "#171717" }}
          className="md:col-span-1 bg-black border border-white/5 p-6 flex flex-col justify-between group min-h-[160px]"
        >
          <div className="h-16 w-full mb-2">
            <ResponsiveVisual />
          </div>
          <h3 className="text-lg font-bold text-white">Responsive</h3>
        </motion.div>

        <motion.div
          whileHover={{ backgroundColor: "#171717" }}
          className="md:col-span-2 bg-black border border-white/5 p-6 flex items-center justify-between group"
        >
          <div>
            <h3 className="text-2xl font-bold mb-1 text-white">
              Content Writing
            </h3>
            <p className="text-xs text-neutral-400 group-hover:text-neutral-300">
              Voice & Tone aligned with brand.
            </p>
          </div>
          <div className="w-32 h-16">
            <ContentVisual />
          </div>
        </motion.div>
        <motion.div
          whileHover={{ backgroundColor: "#171717" }}
          className="md:col-span-2 bg-black border border-white/5 p-6 flex flex-col md:flex-row md:items-center gap-6 group"
        >
          <div className="w-16 h-16 shrink-0">
            <LogoVisual />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Brand Identity</h3>
            <p className="text-sm text-neutral-400 mt-1 group-hover:text-neutral-300">
              Forging marks for future-forward companies.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesBento;
