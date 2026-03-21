import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import { motion } from "framer-motion";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <LoadingScreen isLoading={isLoading} />
      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <HeroSection />
          <MenuSection />

          {/* Premium Footer */}
          <footer className="relative py-20 overflow-hidden bg-background/50 mt-12 mix-blend-multiply">
            {/* Gradient border top */}
            <div
              className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-full max-w-4xl"
              style={{
                background:
                  "linear-gradient(90deg, transparent, hsla(var(--border), 0.3), hsla(var(--border), 0.7), hsla(var(--border), 0.3), transparent)",
              }}
            />

            {/* Background blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blush/10 blur-[80px] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center justify-center px-6 max-w-xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-display text-3xl md:text-4xl text-foreground tracking-tight">
                  Flavoured Circle
                </h2>
                <p className="mt-3 font-body text-xs md:text-sm tracking-[0.25em] uppercase text-muted-foreground/70">
                  Handcrafted with love
                </p>
              </motion.div>

              <motion.div
                className="mt-10 mb-12"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <a
                  href="https://instagram.com/flavouredcircle"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-foreground hover:text-chocolate transition-colors duration-300"
                >
                  <div className="w-8 h-8 rounded-full bg-blush/20 flex items-center justify-center group-hover:bg-blush/40 transition-colors duration-300">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="text-foreground"
                    >
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </div>
                  <span className="font-body text-sm tracking-wide">@flavouredcircle</span>
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <p className="font-body text-[11px] text-muted-foreground/40">
                  © 2026 Flavoured Circle. All rights reserved.
                </p>
              </motion.div>
            </div>
          </footer>
        </motion.div>
      )}
    </>
  );
};

export default Index;
