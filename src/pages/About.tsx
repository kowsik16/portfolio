import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Cpu, PenTool, Radio, Code2, Wrench } from "lucide-react";
import profilePhoto from "../assets/profile.jpg";

const SectionHeading = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`flex items-center gap-4 mb-12 ${className}`}>
    <h2 className="text-3xl font-display font-bold tracking-tight text-white shrink-0">
      {children}
    </h2>
    <div className="h-px bg-white/10 flex-1"></div>
  </div>
);

export default function About() {
  return (
    <Layout>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SectionHeading>ABOUT ME</SectionHeading>

          {/* Profile Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            <div className="lg:col-span-4">
              <div className="relative aspect-square border border-white/10 bg-white/5 p-4 group">
                <div className="absolute -top-px -left-px w-4 h-4 border-t-2 border-l-2 border-accent transition-all group-hover:w-8 group-hover:h-8"></div>
                <div className="absolute -top-px -right-px w-4 h-4 border-t-2 border-r-2 border-accent transition-all group-hover:w-8 group-hover:h-8"></div>
                <div className="absolute -bottom-px -left-px w-4 h-4 border-b-2 border-l-2 border-accent transition-all group-hover:w-8 group-hover:h-8"></div>
                <div className="absolute -bottom-px -right-px w-4 h-4 border-b-2 border-r-2 border-accent transition-all group-hover:w-8 group-hover:h-8"></div>

                <div className="w-full h-full bg-black/40 flex items-center justify-center relative overflow-hidden">
                  <img
                    src={profilePhoto}
                    alt="Kowsik K - Mechatronics Engineering Student"
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col justify-center">
              <div className="font-mono text-accent text-sm mb-4">
                INITIALIZING PROFILE...
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I am a final-year Mechatronics Engineering student passionate
                about robotics, autonomous systems, embedded systems, and
                solving real-world engineering problems.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                I believe in building, prototyping, integrating, and testing.
                Theoretical knowledge finds its true purpose when applied to
                mechanical design, real-time sensor processing, and machine
                intelligence. I don't just study Mechatronics — I build it.
              </p>
            </div>
          </div>

          {/* Education */}
          <SectionHeading>EDUCATION</SectionHeading>
          <div className="space-y-6 mb-24 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-accent bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 border border-white/5 bg-white/[0.02] hover:border-accent/30 transition-colors">
                <div className="font-mono text-accent text-xs mb-2">
                  2023 - 2027
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-1">
                  B.E. Mechatronics Engineering
                </h3>
                <div className="text-muted-foreground mb-4">
                  Kumaraguru College of Technology
                </div>
                <div className="font-mono text-sm border border-white/10 inline-block px-3 py-1">
                  CGPA: 8.517
                </div>
              </div>
            </div>

            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-background shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10">
                <div className="w-2 h-2 bg-white/40 rounded-full"></div>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 border border-white/5 bg-white/[0.02] hover:border-white/20 transition-colors">
                <div className="font-mono text-white/50 text-xs mb-2">
                  Completed
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-1">
                  Higher Secondary
                </h3>
                <div className="text-muted-foreground mb-4">
                  P.S. Matriculation Higher Secondary School
                </div>
                <div className="font-mono text-sm border border-white/10 inline-block px-3 py-1">
                  Percentage: 89.1%
                </div>
              </div>
            </div>
          </div>

          {/* Skills */}
          <SectionHeading>TECHNICAL CAPABILITIES</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {[
              {
                title: "Robotics",
                icon: <Radio size={20} />,
                skills: [
                  "ROS / ROS 2",
                  "Autonomous Navigation",
                  "LiDAR",
                  "SLAM",
                  "Path Planning",
                  "Obstacle Avoidance",
                  "Gazebo / Simulation",
                ],
              },
              {
                title: "CAD & Design",
                icon: <PenTool size={20} />,
                skills: [
                  "Fusion 360",
                  "SolidWorks",
                  "AutoCAD",
                  "Mechanical Design",
                  "Product Development",
                ],
              },
              {
                title: "Embedded & Electronics",
                icon: <Cpu size={20} />,
                skills: [
                  "Arduino",
                  "ESP32",
                  "Raspberry Pi",
                  "Embedded Systems",
                  "Sensors",
                  "PCB Design",
                  "IoT",
                ],
              },
              {
                title: "Programming",
                icon: <Code2 size={20} />,
                skills: ["Python", "C", "C++"],
              },
              {
                title: "Engineering",
                icon: <Wrench size={20} />,
                skills: [
                  "Prototyping",
                  "System Integration",
                  "Testing",
                  "Problem Solving",
                ],
              },
            ].map((category, i) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="border border-white/5 bg-white/[0.02] p-6 hover:border-accent/40 transition-colors group"
              >
                <div className="flex items-center gap-3 mb-6 text-white group-hover:text-accent transition-colors">
                  {category.icon}
                  <h3 className="font-mono font-bold tracking-wide">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-mono border border-white/10 text-muted-foreground hover:border-accent hover:text-accent hover:bg-accent/10 transition-all cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
            <div>
              <SectionHeading className="mb-8">SOFT SKILLS</SectionHeading>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Leadership & Team Coordination",
                  "Problem Solving",
                  "Public Speaking",
                  "Time Management",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="border border-white/5 p-4 flex items-center justify-center text-center font-mono text-sm text-muted-foreground hover:text-white transition-colors bg-white/[0.01]"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading className="mb-8">LANGUAGES</SectionHeading>
              <div className="space-y-4">
                {[
                  { lang: "Tamil", level: "Native" },
                  { lang: "English", level: "Professional" },
                  { lang: "German", level: "Basic" },
                  { lang: "Sanskrit", level: "Basic" },
                ].map((item) => (
                  <div
                    key={item.lang}
                    className="flex justify-between items-center border-b border-white/5 pb-2 font-mono text-sm"
                  >
                    <span className="text-white">{item.lang}</span>
                    <span className="text-accent">{item.level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}
