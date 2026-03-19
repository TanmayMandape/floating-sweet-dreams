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

          {/* Footer */}
          <footer className="py-12 text-center border-t border-border/50">
            <p className="font-display text-xl text-foreground">Flavoured Circle</p>
            <p className="mt-2 font-body text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Handcrafted with love
            </p>
          </footer>
        </motion.div>
      )}
    </>
  );
};

export default Index;
