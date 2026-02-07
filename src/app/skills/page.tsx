import { skills } from "@/data/skills";
import AnimatedGradient from "@/components/AnimatedGradient";
import FloatingDots from "@/components/FloatingDots";
export default function SkillsPage() {
  return (
    <main className="min-h-screen pt-32 px-6 text-center">
      <h1 className="text-4xl font-bold mb-10">Skills</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
        {skills.map((skill) => (
          <div
            key={skill}
            className="bg-white/10 backdrop-blur rounded-xl py-4 shadow hover:scale-105 transition"
          ><AnimatedGradient />
          <FloatingDots />
            {skill}
          </div>
        ))}
      </div>
    </main>
  );
}
