"use client";

import Image from "next/image";
import GooeyNav from "@/components/GooeyNav";
import Footer from "@/components/Footer";
import AnimatedGradient from "@/components/AnimatedGradient";
import FloatingDots from "@/components/FloatingDots";

export default function ProjectsPage() {
  const items = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Skills", href: "/skills" },
    { label: "Projects", href: "/projects" },
    { label: "Contact", href: "/contact" },
  ];

  const projects = [
    {
      title: "Portfolio Website",
      description:
        "Modern responsive portfolio built with Next.js and Tailwind CSS.",
      image: "/project 1.jpg",
    },
    {
      title: "E-commerce App",
      description:
        "Interactive shopping experience with smooth UI animations.",
      image: "/project 2.jpg",
    },
    {
      title: "Task Manager",
      description:
        "Organize your tasks efficiently using React & TypeScript.",
      image: "/project 3.webp",
    },
    {
      title: "Blog Platform",
      description:
        "Dynamic blog platform with markdown support.",
      image: "/project 4.jfif",
    },
    {
      title: "Dashboard UI",
      description:
        "Admin dashboard with charts, analytics, and dark mode.",
      image: "/project 5.jpg",
    },
    {
      title: "Chat App",
      description:
        "Real-time messaging app with sockets integration.",
      image: "/project 6.jpg",
    },
    {
      title: "Landing Page",
      description:
        "Creative landing page with animations and scroll effects.",
      image: "/project 7.jpg",
    },
    {
      title: "Weather App",
      description:
        "Live weather updates with API integration.",
      image: "/project 8.jfif",
    },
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
      <main className="flex flex-col grow items-center justify-start 
                       px-6 md:px-20 pt-32 gap-12 text-center">

        {/* Heading */}
        <h1
          className="text-4xl md:text-6xl font-extrabold"
          style={{
            textShadow: `
              0 0 3px #00ffff,
              0 0 6px #00ffff,
              0 0 10px #00ffff
            `,
          }}
        >
          Projects
        </h1>

        {/* Subtitle */}
        <p className="max-w-3xl text-grey-900 text-lg md:text-xl leading-relaxed">
          A selection of modern, responsive, and thoughtfully engineered
          projects showcasing clean UI, smooth interactions, and scalable
          architectures built with Next.js, TypeScript, and Tailwind CSS.
        </p>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
                        gap-8 w-full">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden
                         backdrop-blur-xl bg-grey-900 border border-white/20
                         transition-transform duration-500 hover:-translate-y-2
                         hover:shadow-[0_0_35px_rgba(0,255,255,0.35)]"
            >
              {/* Glow overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100
                              transition-opacity duration-500
                              bg-linear-to-br from-cyan-400/20 via-transparent to-blue-500/20" />

              {/* Image */}
              <div className="relative w-full h-48">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="relative z-10 p-5 text-left">
                <h2 className="text-lg font-semibold mb-1">
                  {project.title}
                </h2>
                <p className="text-grey-600 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

    </div>
  );
}
