import { motion, useScroll, useTransform } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useRef } from "react";
import { Trophy, Award, BookOpen, ExternalLink, Users } from "lucide-react";

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <Layout>
      <div className="container mx-auto px-6 md:px-12 pb-24" ref={containerRef}>
        <div className="mb-20">
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-4">
            EXPERIENCE & ACHIEVEMENTS
          </h1>
          <div className="w-20 h-1 bg-accent"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Timeline Column */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-mono text-white mb-12 flex items-center">
              <span className="text-accent mr-4">_</span>EXPERIENCE
            </h2>

            <div className="relative pl-8 md:pl-12">
              {/* Animated Timeline Line */}
              <div className="absolute top-0 left-[15px] bottom-0 w-[1px] bg-white/10"></div>
              <motion.div
                className="absolute top-0 left-[15px] w-[2px] bg-accent shadow-[0_0_10px_#00d4ff]"
                style={{ height: lineHeight, originY: 0 }}
              ></motion.div>

              {/* Experience Item */}
              <div className="relative mb-16">
                <div className="absolute -left-[32px] md:-left-[48px] top-1 w-8 h-8 rounded-full bg-background border border-accent flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>

                <div className="border border-white/5 bg-white/[0.02] p-6 md:p-8 hover:border-accent/30 transition-colors">
                  <div className="font-mono text-sm text-accent mb-2">
                    [2024 - 2026]
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-1">
                    iQube Innovation Center
                  </h3>

                  <div className="text-muted-foreground font-mono text-sm mb-6">
                    Product Development & Prototyping
                  </div>

                  <p className="text-white/80 leading-relaxed mb-6 border-l-2 border-white/10 pl-4">
                    "End-to-end product development — design, prototyping, and
                    testing"
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-mono text-xs text-white/50 mb-3">
                      KEY HIGHLIGHTS:
                    </h4>

                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "Mechanical design",
                        "Embedded systems",
                        "ROS simulation",
                        "Real-world applications",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-accent/50 rounded-sm mr-3"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Experience Item */}
              <div className="relative mb-16">
                <div className="absolute -left-[32px] md:-left-[48px] top-1 w-8 h-8 rounded-full bg-background border border-accent flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>

                <div className="border border-white/5 bg-white/[0.02] p-6 md:p-8 hover:border-accent/30 transition-colors">
                  <div className="font-mono text-sm text-accent mb-2">
                    [JUN - 2026]
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-1">
                    Enlight Wisdom
                  </h3>

                  <div className="text-muted-foreground font-mono text-sm mb-6">
                    Robotics Intern
                  </div>

                  <p className="text-white/80 leading-relaxed mb-6 border-l-2 border-white/10 pl-4">
                    "Robotics development, integration, and automation"
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-mono text-xs text-white/50 mb-3">
                      KEY HIGHLIGHTS:
                    </h4>

                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "Robotics development",
                        "Robot integration",
                        "Automation",
                        "Real-world applications",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-accent/50 rounded-sm mr-3"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Experience Item */}
              <div className="relative mb-16">
                <div className="absolute -left-[32px] md:-left-[48px] top-1 w-8 h-8 rounded-full bg-background border border-accent flex items-center justify-center z-10">
                  <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
                </div>

                <div className="border border-white/5 bg-white/[0.02] p-6 md:p-8 hover:border-accent/30 transition-colors">
                  <div className="font-mono text-sm text-accent mb-2">
                    [JUL - 2026]
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white mb-1">
                    Wheels India Private Limited
                  </h3>

                  <div className="text-muted-foreground font-mono text-sm mb-6">
                    Mechatronics Intern
                  </div>

                  <p className="text-white/80 leading-relaxed mb-6 border-l-2 border-white/10 pl-4">
                    "Industrial automation, CNC systems, and manufacturing
                    engineering"
                  </p>

                  <div className="space-y-2">
                    <h4 className="font-mono text-xs text-white/50 mb-3">
                      KEY HIGHLIGHTS:
                    </h4>

                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {[
                        "CNC machine systems",
                        "Industrial automation",
                        "Fanuc & Siemens controls",
                        "Manufacturing systems",
                      ].map((item) => (
                        <li
                          key={item}
                          className="flex items-center text-sm text-muted-foreground"
                        >
                          <span className="w-1.5 h-1.5 bg-accent/50 rounded-sm mr-3"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Leadership, Publications, Certs */}
          <div className="lg:col-span-5 space-y-16">
            {/* Leadership */}
            <div>
              <h2 className="text-2xl font-mono text-white mb-8 flex items-center">
                <span className="text-accent mr-4">_</span>LEADERSHIP
              </h2>
              <div className="space-y-4">
                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-5 border-l-2 border-accent bg-white/[0.02] flex items-start gap-4"
                >
                  <Users className="text-accent mt-1" size={20} />
                  <div>
                    <h3 className="font-bold text-white">
                      IEEE Robotics and Automation Society
                    </h3>
                    <div className="text-sm font-mono text-muted-foreground mt-1">
                      Chair{" "}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-5 border-l-2 border-white/20 bg-white/[0.02] flex items-start gap-4"
                >
                  <Users className="text-white/50 mt-1" size={20} />
                  <div>
                    <h3 className="font-bold text-white">Red Ribbon Club</h3>
                    <div className="text-sm font-mono text-muted-foreground mt-1">
                      President{" "}
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ x: 5 }}
                  className="p-5 border-l-2 border-white/20 bg-white/[0.02] flex items-start gap-4"
                >
                  <Users className="text-white/50 mt-1" size={20} />
                  <div>
                    <h3 className="font-bold text-white">Rotaract</h3>
                    <div className="text-sm font-mono text-muted-foreground mt-1">
                      TRF Chair
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Publication */}
            <div>
              <h2 className="text-2xl font-mono text-white mb-8 flex items-center">
                <span className="text-accent mr-4">_</span>RESEARCH
              </h2>
              <div className="border border-white/10 bg-card p-6 group hover:border-accent/50 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div className="font-mono text-[10px] text-accent tracking-widest border border-accent/20 bg-accent/5 px-2 py-1">
                    PUBLICATION
                  </div>
                  <BookOpen
                    className="text-muted-foreground group-hover:text-accent transition-colors"
                    size={20}
                  />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  The Evolution of Robot Operating Systems: A Review of ROS 2
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Covers ROS 2 architecture, DDS middleware, real-time
                  performance, security, and modern robotic system design.
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs font-mono text-white/40">
                    DOI: 10.5281/zenodo.15623121
                  </span>
                  <a
                    href="https://doi.org/10.5281/zenodo.15623121"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center text-xs font-mono text-accent hover:underline"
                  >
                    View <ExternalLink size={14} className="ml-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-2xl font-mono text-white mb-8 flex items-center">
                <span className="text-accent mr-4">_</span>CERTIFICATIONS
              </h2>
              <div className="grid gap-3">
                {[
                  { title: "Python Programming", issuer: "Google / Coursera" },
                  { title: "Embedded System Developer", issuer: "AICTE" },
                  { title: "AutoCAD 2024", issuer: "LinkedIn Learning" },
                  { title: "Scilab Training", issuer: "IIT Bombay" },
                  {
                    title: "SolidWorks 3D Software Associate",
                    issuer: "Dassault Systèmes",
                  },
                ].map((cert, i) => (
                  <div
                    key={i}
                    className="flex items-center p-4 border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-colors group"
                  >
                    <Award
                      className="text-white/30 mr-4 group-hover:text-accent transition-colors"
                      size={20}
                    />
                    <div>
                      <div className="font-bold text-white/90 text-sm">
                        {cert.title}
                      </div>
                      <div className="font-mono text-xs text-muted-foreground mt-1">
                        {cert.issuer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
