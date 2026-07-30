import { motion } from "framer-motion";
import { Link } from "wouter";
import { useEffect, useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { ChevronRight } from "lucide-react";

const TypewriterText = () => {
  const titles = [
    "MECHATRONICS ENGINEER",
    "ROBOTICS ENGINEER",
    "AUTONOMOUS SYSTEMS",
    "MECHNAICAL SYSTEMS",
  ];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-6 overflow-hidden">
      <motion.div
        key={titleIndex}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -20, opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-accent text-sm md:text-base tracking-widest"
      >
        {titles[titleIndex]}
      </motion.div>
    </div>
  );
};

const SystemStatus = () => {
  const statuses = [
    { label: "ROBOTICS", state: "ONLINE" },
    { label: "ROS 2", state: "ACTIVE" },
    { label: "AUTONOMY", state: "ACTIVE" },
    { label: "EMBEDDED", state: "READY" },
    { label: "PROTOTYPING", state: "ACTIVE" },
    { label: "CAD / DESIGN", state: "READY" },
  ];

  return (
    <div className="border border-white/10 bg-black/40 backdrop-blur-sm p-6 relative overflow-hidden group">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent to-transparent opacity-30"></div>

      <h3 className="font-mono text-xs text-muted-foreground mb-4 tracking-widest flex items-center">
        <span className="w-2 h-2 bg-accent mr-2 animate-pulse rounded-full"></span>
        SYSTEM STATUS
      </h3>
      <div className="space-y-3 font-mono text-sm">
        {statuses.map((status, i) => (
          <div key={status.label} className="flex items-center justify-between">
            <span className="text-white/70 w-32">{status.label}</span>
            <div className="flex-1 mx-4 flex gap-1 h-3 overflow-hidden">
              {Array.from({ length: 12 }).map((_, j) => (
                <motion.div
                  key={j}
                  initial={{ opacity: 0.1 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 + j * 0.05, duration: 0.1 }}
                  className="flex-1 bg-accent/60 h-full"
                ></motion.div>
              ))}
            </div>
            <span className="text-accent text-xs w-16 text-right">
              {status.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Home() {
  return (
    <Layout>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[70vh]">
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-8 z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center space-x-2 font-mono text-xs text-muted-foreground tracking-widest"
            >
              <span>[ AVAILABLE FOR OPPORTUNITIES ]</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 1 }}
                className="w-2 h-3 bg-accent inline-block"
              />
            </motion.div>

            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white tracking-tighter leading-none mb-4 flex overflow-hidden">
                {Array.from("KOWSIK K").map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: i * 0.05 + 0.2,
                      duration: 0.5,
                      type: "spring",
                      damping: 20,
                    }}
                    className={letter === " " ? "w-4" : ""}
                  >
                    {letter}
                  </motion.span>
                ))}
              </h1>
              <TypewriterText />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed"
            >
              Building intelligent machines that connect mechanical design,
              electronics, embedded systems, and robotics.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-sm font-mono text-white/50"
            >
              Final-Year B.E. Mechatronics Engineering · Kumaraguru College of
              Technology
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link
                href="/projects"
                className="bg-accent text-background px-8 py-3 font-mono font-bold hover:bg-white transition-colors flex items-center justify-center group"
              >
                EXPLORE MY WORK
                <ChevronRight
                  className="ml-2 group-hover:translate-x-1 transition-transform"
                  size={18}
                />
              </Link>
              <a
                href="https://drive.google.com/uc?export=download&id=1akD7ZaLiSdF1DdC96e_SDwdP8mmZwLyt"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white px-8 py-3 font-mono hover:border-accent hover:text-accent transition-colors flex items-center justify-center"
              >
                DOWNLOAD RESUME
              </a>
            </motion.div>
          </div>

          {/* Right Visual - Abstract Robotics Visualization */}
          <div className="relative h-[400px] lg:h-[600px] w-full flex items-center justify-center opacity-80 pointer-events-none">
            {/* Core Node */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <div className="w-64 h-64 border border-dashed border-accent/30 rounded-full"></div>
              <div className="absolute w-96 h-96 border border-white/10 rounded-full"></div>
            </motion.div>

            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 bg-accent/20 border border-accent rounded-sm shadow-[0_0_30px_rgba(0,212,255,0.3)] flex items-center justify-center"
            >
              <div className="w-8 h-8 bg-accent/50 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </motion.div>

            {/* Orbiting Elements */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-64 h-64 flex items-center justify-start"
            >
              <div className="w-3 h-3 bg-white/80 rounded-full shadow-[0_0_10px_white]"></div>
            </motion.div>

            {/* Data Labels */}
            <div className="absolute inset-0">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute top-1/4 left-1/4 font-mono text-xs text-accent border border-accent/30 px-2 py-1 bg-black/50"
              >
                ROS 2
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.2, duration: 1 }}
                className="absolute bottom-1/4 right-1/4 font-mono text-xs text-white/70 border border-white/20 px-2 py-1 bg-black/50"
              >
                SLAM
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.4, duration: 1 }}
                className="absolute top-1/3 right-1/3 font-mono text-xs text-white/70 border border-white/20 px-2 py-1 bg-black/50"
              >
                LiDAR
              </motion.div>
            </div>

            {/* Coordinate Axis */}
            <div className="absolute bottom-0 left-0 flex items-end opacity-50">
              <div className="h-16 w-px bg-red-500 relative">
                <span className="absolute -top-4 -left-1 font-mono text-[10px] text-red-500">
                  Z
                </span>
              </div>
              <div className="w-16 h-px bg-green-500 relative">
                <span className="absolute -right-4 -top-2 font-mono text-[10px] text-green-500">
                  X
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <SystemStatus />
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Projects", val: "5+" },
              { label: "Competitions", val: "2", sub: "IRoC-U, e-Yantra" },
              { label: "Publications", val: "1" },
              { label: "Leadership", val: "4+" },
            ].map((metric, i) => (
              <motion.div
                key={metric.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.1 }}
                whileHover={{
                  y: -5,
                  borderColor: "rgba(0,212,255,0.4)",
                  boxShadow: "0 10px 30px -15px rgba(0,212,255,0.2)",
                }}
                className="border border-white/5 bg-white/[0.02] p-6 flex flex-col justify-center transition-all duration-300"
              >
                <div className="text-3xl font-display font-bold text-white mb-2">
                  {metric.val}
                </div>
                <div className="text-sm font-mono text-muted-foreground">
                  {metric.label}
                </div>
                {metric.sub && (
                  <div className="text-[10px] font-mono text-white/30 mt-1">
                    {metric.sub}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
