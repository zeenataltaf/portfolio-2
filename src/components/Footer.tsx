"use client";

import { FaGithub, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

export default function Footer({ className = "" }: { className?: string }) {
  return (
    <footer
      className={`w-full py-10 px-6 bg-black/40 backdrop-blur-md border-t border-white/10 ${className}`}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        {/* Left Text */}
        <p className="text-white/70 text-sm text-center md:text-left">
          © {new Date().getFullYear()} Zeenat BB. All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white transition-all duration-300
                       hover:scale-110 hover:drop-shadow-[0_0_10px_#7C7CFF]"
          >
            <FaGithub size={22} />
          </a>

          <a
            href="https://facebook.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white transition-all duration-300
                       hover:scale-110 hover:drop-shadow-[0_0_10px_#00F5FF]"
          >
            <FaFacebookF size={20} />
          </a>

          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/70 hover:text-white transition-all duration-300
                       hover:scale-110 hover:drop-shadow-[0_0_10px_#0A66C2]"
          >
            <FaLinkedinIn size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
