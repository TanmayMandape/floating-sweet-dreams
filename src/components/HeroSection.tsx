import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import cupcakeImg from "@/assets/cupcake-hero.png";
import cakeImg from "@/assets/cake-hero.png";
import brownieImg from "@/assets/brownie-hero.png";

const HeroSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[400px] md:w-[500px] h-[400px] md:h-[500px] rounded-full bg-blush/20 blob floating-drift" />
        <div className="absolute -bottom-32 -right-32 w-[500px] md:w-[600px] h-[500px] md:h-[600px] rounded-full bg-sage/15 blob floating-drift-delay" />
        <div className="absolute top-1/3 right-1/4 w-[250px] md:w-[300px] h-[250px] md:h-[300px] rounded-full bg-blush/10 blob floating-slow" />
      </div>

      {/* Floating dessert images */}
      <motion.div style={{ y: y1 }} className="absolute top-[12%] left-[5%] md:left-[12%]">
        <motion.img
          src={cupcakeImg}
          alt="Cupcake"
          className="w-24 sm:w-28 md:w-44 floating drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotate: -10, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </motion.div>

      <motion.div style={{ y: y3 }} className="absolute top-[15%] right-[4%] md:right-[14%]">
        <motion.img
          src={cakeImg}
          alt="Cake"
          className="w-28 sm:w-32 md:w-48 floating-delay-1 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotate: 10, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </motion.div>

      <motion.div style={{ y: y2 }} className="absolute bottom-[15%] left-[10%] md:left-[22%]">
        <motion.img
          src={brownieImg}
          alt="Brownie"
          className="w-20 sm:w-24 md:w-36 floating-delay-2 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotate: -5, filter: "blur(10px)" }}
          animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
      </motion.div>

      {/* Center content */}
      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 text-center px-5 sm:px-6 max-w-3xl"
      >
        <motion.p
          className="font-body text-[11px] sm:text-xs md:text-sm tracking-[0.4em] uppercase text-muted-foreground mb-5 md:mb-6"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          Premium Desserts
        </motion.p>
        <motion.h1
          className="font-display text-6xl sm:text-7xl md:text-[7.5rem] lg:text-[8.5rem] tracking-[-0.03em] text-foreground leading-[0.85]"
          style={{
            textShadow: "0 2px 20px rgba(80, 40, 30, 0.08)",
          }}
          initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          Flavoured
          <br />
          <span className="italic tracking-[-0.04em] text-blush prune-italic">Circle</span>
        </motion.h1>
        <motion.p
          className="mt-5 md:mt-6 font-body text-sm sm:text-base md:text-lg text-muted-foreground max-w-sm sm:max-w-md mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 20, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          Where every bite is a masterpiece crafted with passion and the finest
          ingredients.
        </motion.p>
        <motion.div
          className="mt-8 md:mt-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
        >
          <motion.a
            href="#menu"
            className="inline-block font-body text-xs sm:text-sm tracking-[0.2em] uppercase border-b-2 border-foreground pb-1 text-foreground hover:border-blush hover:text-chocolate transition-colors duration-300 min-h-[44px] leading-[44px]"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Menu
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-5 h-8 rounded-full border-2 border-foreground/30 flex justify-center pt-1.5">
          <motion.div
            className="w-1 h-2 rounded-full bg-foreground/40"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, 4, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
