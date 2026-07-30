import { motion, AnimatePresence } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { useState, useRef } from "react";
import { X, Github, ExternalLink } from "lucide-react";

const projectsData = [
  {
    id: "01",
    title: "Autonomous Mobile Bot",
    tagline: "LiDAR + ROS",
    category: "ROBOTICS",
    description:
      "Designed and developed an autonomous mobile robot for real-time navigation using LiDAR and ROS. Implemented environment mapping, obstacle avoidance, path planning, and real-time sensor processing.",
    tech: ["ROS 2", "LiDAR", "SLAM", "Navigation", "Python", "Robotics"],
    details: {
      problem:
        "Need for reliable autonomous mapping and navigation in dynamic indoor environments.",
      objective:
        "Build a robust mobile robot capable of generating maps and navigating without human intervention.",
      approach:
        "Integrated a 2D LiDAR with a differential drive chassis, using ROS 2 for sensor fusion, SLAM (Simultaneous Localization and Mapping), and Nav2 stack for path planning.",
      hardware:
        "Differential Drive Base, 2D LiDAR, Computing Unit (Raspberry Pi/Jetson), Microcontroller, Motor Drivers.",
      software: "ROS 2, Python, Nav2, Cartographer/SLAM Toolbox.",
      outcome:
        "Successfully simulated and demonstrated reliable autonomous waypoint navigation and dynamic obstacle avoidance.",
    },
  },
  {
    id: "02",
    title: "ANAV",
    tagline: "ISRO IRoC-U 2025",
    category: "AUTONOMOUS SYSTEMS",
    description:
      "Autonomous navigation system for aerial vehicles in GNSS-denied environments. Designed for the ISRO Robotics Challenge 2025, featuring navigation & guidance, landing site detection, stability control, and autonomous flight strategy.",
    tech: [
      "Autonomous Navigation",
      "Computer Vision",
      "Flight Control",
      "Python",
    ],
    details: {
      problem:
        "Aerial navigation fails when GPS/GNSS signals are unavailable, common in space exploration or dense environments.",
      objective:
        "Develop a vision-based autonomous navigation and landing system for the ISRO challenge.",
      approach:
        "Utilized optical flow and visual odometry for state estimation, coupled with computer vision algorithms for precise landing site identification and targeting.",
      hardware:
        "Quadcopter platform, Downward-facing camera, Companion computer, Flight Controller.",
      software: "Python, OpenCV, MAVROS, PX4/ArduPilot.",
      outcome:
        "Demonstrated stable flight and accurate landing marker detection in simulated GNSS-denied scenarios.",
    },
  },
  {
    id: "03",
    title: "Warehouse Drone",
    tagline: "e-Yantra",
    category: "DRONE SYSTEMS",
    description:
      "Autonomous quadcopter for warehouse automation. Features navigation, obstacle avoidance, computer vision for package detection, and dynamic path planning.",
    tech: [
      "Quadcopter",
      "Computer Vision",
      "Navigation",
      "ROS",
      "Path Planning",
    ],
    details: {
      problem:
        "Inefficient manual inventory tracking and package localization in large warehouses.",
      objective:
        "Deploy an autonomous drone to scan barcodes/QR codes and track packages dynamically.",
      approach:
        "Integrated ROS with computer vision for marker detection. Implemented path planning to cover warehouse aisles efficiently while avoiding structural obstacles.",
      hardware: "Custom drone frame, Vision sensors, Companion computer.",
      software: "ROS, Computer Vision, Path Planning Algorithms.",
      outcome:
        "Developed a functional prototype capable of navigating aisles and logging package locations.",
    },
  },
  {
    id: "04",
    title: "Automated Jeevamrutham System",
    tagline: "Organic Fertigation",
    category: "EMBEDDED SYSTEMS",
    description:
      "Automated organic fertilizer preparation system with crank-slider mixing mechanism, Arduino control, RTC-based scheduling, sensors, solenoid valves, dosing, and fertigation pumping.",
    tech: ["Arduino", "Embedded C", "RTC", "Sensors", "Solenoid Control"],
    details: {
      problem:
        "Preparation of Jeevamrutham (organic fertilizer) requires manual, time-consuming periodic mixing.",
      objective:
        "Automate the mixing and distribution process with precise timing and dosing.",
      approach:
        "Designed a mechanical crank-slider mechanism for mixing, controlled by an Arduino and RTC for scheduled operations. Integrated solenoid valves for automated dispensing.",
      hardware:
        "Arduino, RTC Module, Solenoid Valves, DC Motors, Relays, Custom mixing mechanism.",
      software: "Embedded C, Arduino IDE.",
      outcome:
        "Reduced manual labor significantly and ensured consistent fertilizer quality through automated scheduled mixing.",
    },
  },
  {
    id: "05",
    title: "Hydro-Acoustic Fish Catcher",
    tagline: "Acoustic Detection",
    category: "ACOUSTIC SYSTEMS",
    description:
      "System for detecting and locating fish using acoustic methods. Features hydro-acoustic sensing, signal processing, and underwater detection system design.",
    tech: ["Acoustic Sensing", "Signal Processing", "Underwater Systems"],
    details: {
      problem:
        "Traditional fishing relies on guesswork, leading to inefficiency and time loss.",
      objective: "Use acoustic signatures to locate fish schools accurately.",
      approach:
        "Employed hydrophones to capture underwater acoustic signals, applying signal processing to identify specific frequencies associated with fish movement.",
      hardware: "Hydrophones, Amplifiers, Signal Processing Unit.",
      software: "Signal processing algorithms, Data visualization.",
      outcome:
        "Successfully filtered ambient noise and identified acoustic anomalies indicating target presence.",
    },
  },
  {
    id: "06",
    title: "[More Projects Coming Soon]",
    tagline: "In Development",
    category: "IN PROGRESS",
    description:
      "More robotics and embedded systems projects are in development. Check back soon or reach out to learn more.",
    tech: ["TBD", "Robotics", "Embedded"],
    details: {
      problem: "— [To be added]",
      objective: "— [To be added]",
      approach: "— [To be added]",
      hardware: "— [To be added]",
      software: "— [To be added]",
      outcome: "— [To be added]",
    },
  },
];

// Interactive Card Component with 3D Tilt
const ProjectCard = ({
  project,
  onClick,
}: {
  project: any;
  onClick: () => void;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left; // x position within the element.
    const y = e.clientY - rect.top; // y position within the element.

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
    const rotateY = ((x - centerX) / centerX) * 10;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onClick}
        data-cursor="project"
        className="h-full border border-white/10 bg-card p-6 flex flex-col relative overflow-hidden group cursor-none transition-all duration-200 ease-out"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Background elements */}
        <div className="absolute top-4 right-4 text-6xl font-display font-bold text-white/[0.03] select-none pointer-events-none group-hover:scale-110 transition-transform duration-500">
          {project.id}
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:14px_14px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

        {/* Content */}
        <div
          style={{ transform: "translateZ(30px)" }}
          className="flex-1 flex flex-col relative z-10"
        >
          <div className="font-mono text-[10px] text-accent tracking-widest border border-accent/20 bg-accent/5 px-2 py-1 self-start mb-4">
            {project.category}
          </div>

          <h3 className="text-2xl font-display font-bold text-white mb-1 group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-xs text-white/50 mb-4">
            {project.tagline}
          </p>

          <p className="text-sm text-muted-foreground line-clamp-3 mb-6 flex-1">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6 mt-auto">
            {project.tech.map((t: string) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2 py-1 bg-white/5 text-white/70 group-hover:bg-white/10 transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 pt-4 border-t border-white/5">
            <button className="flex-1 text-xs font-mono bg-white/5 hover:bg-accent hover:text-black py-2 transition-colors">
              VIEW DETAILS
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  return (
    <Layout>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white mb-4">
            PROJECTS
          </h1>
          <p className="text-lg text-muted-foreground font-mono">
            Engineering work, real systems, real outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projectsData.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-12"
          >
            <div
              className="absolute inset-0 bg-background/90 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative w-full max-w-4xl max-h-full bg-card border border-white/10 overflow-y-auto custom-scrollbar flex flex-col"
            >
              {/* Header */}
              <div className="sticky top-0 bg-card/95 backdrop-blur-md border-b border-white/10 p-6 flex justify-between items-start z-10">
                <div>
                  <div className="font-mono text-[10px] text-accent tracking-widest border border-accent/20 bg-accent/5 px-2 py-1 inline-block mb-3">
                    {selectedProject.category}
                  </div>
                  <h2 className="text-3xl font-display font-bold text-white mb-2">
                    {selectedProject.title}
                  </h2>
                  <div className="flex gap-4 items-center">
                    <span className="font-mono text-sm text-white/50">
                      {selectedProject.tagline}
                    </span>
                    <a
                      href="#"
                      className="flex items-center text-xs font-mono text-accent hover:underline"
                    >
                      <Github size={14} className="mr-1" /> Source
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 border border-white/10 hover:bg-white/5 text-white/50 hover:text-white transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 md:p-10 space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-4">
                    <h4 className="font-mono text-accent text-sm flex items-center">
                      <span className="w-4 h-[1px] bg-accent mr-2"></span>
                      PROBLEM
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedProject.details.problem}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-mono text-accent text-sm flex items-center">
                      <span className="w-4 h-[1px] bg-accent mr-2"></span>
                      OBJECTIVE
                    </h4>
                    <p className="text-muted-foreground leading-relaxed">
                      {selectedProject.details.objective}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-mono text-accent text-sm flex items-center">
                    <span className="w-4 h-[1px] bg-accent mr-2"></span>APPROACH
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedProject.details.approach}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border border-white/5 p-6 bg-white/[0.01]">
                  <div>
                    <h4 className="font-mono text-white/70 text-xs mb-3">
                      HARDWARE
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedProject.details.hardware}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-mono text-white/70 text-xs mb-3">
                      SOFTWARE
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {selectedProject.details.software}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-mono text-accent text-sm flex items-center">
                    <span className="w-4 h-[1px] bg-accent mr-2"></span>OUTCOME
                  </h4>
                  <p className="text-white/90 leading-relaxed p-4 border-l-2 border-accent bg-accent/5">
                    {selectedProject.details.outcome}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
