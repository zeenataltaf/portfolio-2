"use client";

import Image from "next/image";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import Typewriter from "@/components/Typewriter";
import AnimatedGradient from "@/components/AnimatedGradient";
import FloatingDots from "@/components/FloatingDots";

export default function Home() {
  const items = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const paragraph = `I create sleek, modern web experiences using Next.js, TypeScript, and Tailwind CSS. 
I also leverage AI automation to build smart workflows, APIs, and bots that optimize processes and enhance productivity.`;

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
      <main className="flex flex-col grow items-center justify-start pt-28 px-6 text-center">
        {/* Heading */}
        <h1
          className="text-3xl md:text-5xl font-extrabold mb-12"
          style={{
            textShadow: `
            0 0 4px rgba(255, 80, 80, 0.9),
  0 0 10px rgba(255, 140, 0, 0.8),
  0 0 20px rgba(255, 0, 150, 0.7)
            `,
          }}
        >
          Welcome to My Portfolio
        </h1>

        <div className="flex flex-col md:flex-row items-center gap-12">
          {/* Profile Image */}
          <div
            className="relative w-48 h-48 md:w-60 md:h-60 rounded-full overflow-hidden 
                       border-4 border-white/30 bg-white/10 backdrop-blur-xl
                       ring-4 ring-cyan-400/50 animate-glow"
          >
            <Image
              src="/zeenatimage2.jpeg"
              alt="Zeenat Profile"
              fill
              priority
              className="object-cover rounded-full"
            />
          </div>

          {/* Intro Text */}
          <div className="max-w-md text-left">
            <h2
              className="text-3xl md:text-5xl font-extrabold"
              style={{
                textShadow: `
                 0 0 4px rgba(255, 80, 80, 0.9),
  0 0 10px rgba(255, 140, 0, 0.8),
  0 0 20px rgba(255, 0, 150, 0.7)
                `,
              }}
            >
              Zeenat BB
            </h2>

            <Typewriter
              text={paragraph}
              speed={Math.floor(30000 / paragraph.length)}
              loopDelay={50000}
              className="mt-5 text-grey-900 text-lg md:text-xl leading-relaxed"
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
