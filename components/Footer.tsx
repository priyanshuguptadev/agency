import * as React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="py-12 border-t border-white/10 px-6 bg-black text-neutral-400 text-sm">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="font-bold text-white uppercase tracking-wider">
          Aesthete.
        </div>
        <div className="flex gap-8">
          <a
            href="https://x.com/priyanshuatX"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            Twitter
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://linkedin.com/in/priyanshuguptadev"
            className="hover:text-white transition-colors"
          >
            LinkedIn
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/priyanshuguptadev"
            className="hover:text-white transition-colors"
          >
            Github
          </a>
        </div>
        <div className="text-neutral-600">
          © {new Date().getFullYear()} All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
