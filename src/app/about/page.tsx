"use client";

import Image from "next/image";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import AnimatedGradient from "@/components/AnimatedGradient";
import FloatingDots from "@/components/FloatingDots";

export default function AboutPage() {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const images = ["/profile1.jfif", "/profile 2.jfif", "/profile 3.jpg"];

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Background Animations */}
      <AnimatedGradient />
      <FloatingDots />

      {/* Navbar */}
      <div className="absolute top-4 left-0 w-full z-50 flex justify-center">
        <GooeyNav items={navItems} />
      </div>

      {/* Main Content */}
      <main className="flex flex-col md:flex-row grow items-center justify-center 
                       px-6 md:px-20 pt-32 gap-16 text-center md:text-left">

        {/* Left – Profile Images */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex gap-6">
            {images.slice(0, 2).map((src, idx) => (
              <div
                key={src}
                className="relative w-36 h-36 rounded-full overflow-hidden
                           border-4 border-white/30 bg-white/10 backdrop-blur-xl
                           ring-4 ring-cyan-600/40 animate-glow
                           transition-transform duration-500 hover:scale-105"
              >
                <Image
                  src={src}
                  alt={`Profile ${idx + 1}`}
                  fill
                  className="object-cover rounded-full"
                />
              </div>
            ))}
          </div>

          <div
            className="relative w-40 h-40 rounded-full overflow-hidden
                       border-4 border-white/30 bg-white/10 backdrop-blur-xl
                       ring-4 ring-pink-600/40 animate-glow
                       transition-transform duration-500 hover:scale-105"
          >
            <Image
              src={images[2]}
              alt="Profile 3"
              fill
              className="object-cover rounded-full"
            />
          </div>
        </div>

        {/* Right – About Text */}
        <div className="max-w-xl">
          <h1
            className="text-4xl md:text-6xl font-extrabold mb-6"
            style={{
              textShadow: `
                0 0 3px #00ffff,
                0 0 6px #00ffff,
                0 0 10px #00ffff
              `,
            }}
          >
            About Me
          </h1>

          <p className="text-grey-900 text-lg md:text-xl leading-relaxed">
            Hello! I’m{" "}
            <span className="font-semibold text-cyan-600">Zeenat</span>, a
            creative developer specializing in modern, scalable, and intelligent
            web applications.
            <br />
            <br />
            I work with <span className="text-cyan-600">Next.js</span>,{" "}
            <span className="text-cyan-600">TypeScript</span>, and{" "}
            <span className="text-cyan-600">Tailwind CSS</span> to craft sleek,
            high-performance interfaces.
            <br />
            <br />
            Alongside frontend development, I build{" "}
            <span className="text-cyan-600">AI-powered automations</span>, smart
            workflows, APIs, and bots that optimize processes and boost
            productivity.
          </p>
        </div>
      </main>

    </div>
  );
}
