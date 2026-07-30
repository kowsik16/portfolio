import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Mail, Linkedin, Github, Hexagon, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message transmitted",
        description: "Thank you for reaching out. I'll get back to you soon.",
        className:
          "bg-background border border-accent text-white font-mono rounded-none",
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <Layout>
      <div className="container mx-auto px-6 md:px-12 pb-24 flex flex-col min-h-[calc(100vh-200px)]">
        <div className="mb-16 md:mb-24 mt-8 md:mt-12 text-center md:text-left">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter text-white mb-6 uppercase"
          >
            LET'S BUILD
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-white/20">
              SOMETHING
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl font-mono"
          >
            Interested in robotics, automation, autonomous systems, or
            real-world engineering problems? Let's connect.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 flex-1">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="font-mono text-sm text-accent mb-8 flex items-center">
              <span className="w-8 h-px bg-accent mr-4"></span>
              COMMUNICATION CHANNELS
            </h3>

            <a
              href="mailto:kowsikk05@gmail.com"
              className="flex items-center p-6 border border-white/10 bg-white/[0.02] hover:border-accent hover:bg-accent/5 transition-all group"
            >
              <div className="w-12 h-12 bg-white/5 flex items-center justify-center mr-6 group-hover:bg-accent group-hover:text-black transition-colors">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-sm text-muted-foreground font-mono mb-1">
                  EMAIL
                </div>
                <div className="text-lg text-white font-mono group-hover:text-accent transition-colors">
                  kowsikk05@gmail.com
                </div>
                <div className="text-xs text-white/30 font-mono mt-1">
                  KOWSIK K
                </div>
              </div>
            </a>

            <div className="grid grid-cols-2 gap-6">
              <a
                href="https://linkedin.com/in/kowsik16/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-8 border border-white/10 bg-white/[0.02] hover:border-accent hover:bg-accent/5 transition-all group"
              >
                <Linkedin
                  size={28}
                  className="text-white/50 mb-4 group-hover:text-accent transition-colors"
                />
                <div className="text-sm text-white font-mono">LINKEDIN</div>
              </a>

              <a
                href="https://github.com/kowsik16"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-8 border border-white/10 bg-white/[0.02] hover:border-accent hover:bg-accent/5 transition-all group"
              >
                <Github
                  size={28}
                  className="text-white/50 mb-4 group-hover:text-accent transition-colors"
                />
                <div className="text-sm text-white font-mono">GITHUB</div>
              </a>

              <a
                href="https://grabcad.com/kowsik.k-1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-8 border border-white/10 bg-white/[0.02] hover:border-accent hover:bg-accent/5 transition-all group col-span-2"
              >
                <Hexagon
                  size={28}
                  className="text-white/50 mb-4 group-hover:text-accent transition-colors"
                />
                <div className="text-sm text-white font-mono">GRABCAD</div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          {/*
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <div className="border border-white/10 bg-card p-8 md:p-10 relative">
              <div className="absolute top-0 right-0 w-16 h-16 border-t border-r border-accent pointer-events-none -mt-px -mr-px"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 border-b border-l border-accent pointer-events-none -mb-px -ml-px"></div>

              <div className="font-mono text-[10px] text-white/50 tracking-widest border border-white/10 bg-white/5 px-2 py-1 inline-block mb-8">
                TRANSMISSION TERMINAL
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label
                    htmlFor="name"
                    className="text-xs font-mono text-white/70"
                  >
                    NAME
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full bg-background border border-white/10 p-4 text-white font-mono focus:outline-none focus:border-accent focus:bg-accent/5 transition-colors"
                    placeholder="Enter designation"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-xs font-mono text-white/70"
                  >
                    EMAIL
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full bg-background border border-white/10 p-4 text-white font-mono focus:outline-none focus:border-accent focus:bg-accent/5 transition-colors"
                    placeholder="Enter coordinates"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="message"
                    className="text-xs font-mono text-white/70"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    className="w-full bg-background border border-white/10 p-4 text-white font-mono focus:outline-none focus:border-accent focus:bg-accent/5 transition-colors resize-none"
                    placeholder="Type transmission..."
                  ></textarea>
                </div>

                <div className="text-[10px] font-mono text-white/30 mb-4">
                  Note: Form currently for display — integrate with EmailJS or
                  Formspree when ready.
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent text-background font-mono font-bold p-4 flex items-center justify-center hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
                >
                  {isSubmitting ? (
                    "TRANSMITTING..."
                  ) : (
                    <>
                      SEND MESSAGE{" "}
                      <Send
                        size={16}
                        className="ml-2 group-hover:translate-x-1 transition-transform"
                      />
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
          */}
        </div>

        {/* Footer */}
        <div className="mt-auto pt-24 pb-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-xs text-white/40">
          <div>KOWSIK K · MECHATRONICS ENGINEER </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-accent transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              GitHub
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              GrabCAD
            </a>
          </div>
          <div> </div>
        </div>
      </div>
    </Layout>
  );
}
