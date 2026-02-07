"use client";

import Image from "next/image";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import AnimatedGradient from "@/components/AnimatedGradient";
import FloatingDots from "@/components/FloatingDots";

export default function ContactPage() {
  const items = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Background Animations */}
      <AnimatedGradient />
      <FloatingDots />

      {/* Navbar */}
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={items} />
      </div>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row grow items-center justify-center 
                       pt-32 px-6 md:px-20 gap-14">

        {/* Contact Form */}
        <div
          className="w-full md:w-1/2 backdrop-blur-xl bg-blue-400 
                     border border-white/20 rounded-2xl p-10 shadow-2xl"
        >
          <h1
            className="text-4xl md:text-5xl font-extrabold mb-4"
            style={{
              textShadow: `
                0 0 3px #00ffff,
                0 0 6px #00ffff,
                0 0 10px #00ffff
              `,
            }}
          >
            Contact
          </h1>

          <p className="mb-8 text-white/90 leading-relaxed">
            Your success is my priority. Whether you need help with a project,
            automation, or a modern web solution — let’s connect and build
            something impactful together.
          </p>

          <form className="flex flex-col gap-5">
            <input
              type="text"
              placeholder="First Name"
              className="bg-transparent border-b border-white/40 
                         py-3 px-2 focus:outline-none focus:border-cyan-400 
                         transition placeholder:text-white/50"
            />

            <input
              type="email"
              placeholder="E-mail"
              className="bg-transparent border-b border-white/40 
                         py-3 px-2 focus:outline-none focus:border-cyan-400 
                         transition placeholder:text-white/50"
            />

            <textarea
              placeholder="Message"
              className="bg-transparent border-b border-white/40 
                         py-3 px-2 h-32 resize-none focus:outline-none 
                         focus:border-cyan-400 transition placeholder:text-white/50"
            />

            <button
              type="submit"
              className="mt-6 py-3 rounded-full font-semibold 
                         bg-cyan-400 text-black
                         hover:bg-cyan-300 transition-all 
                         shadow-lg shadow-cyan-500/30"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Illustration */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <div className="relative w-72 h-72 md:w-full md:h-96">
            <Image
              src="/transparent.png"
              alt="Contact Illustration"
              width={800}
              height={484}
              className="object-contain drop-shadow-[0_0_25px_rgba(0,255,255,0.35)]"
              priority
            />
          </div>
        </div>
      </main>

    </div>
  );
}
