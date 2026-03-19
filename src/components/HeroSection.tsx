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

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full bg-blush/20 blob floating-slow" />
        <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full bg-sage/15 blob floating-delay-2" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-blush/10 blob floating-delay-1" />
      </div>

      {/* Floating dessert images */}
      <motion.div style={{ y: y1 }} className="absolute top-[12%] left-[8%] md:left-[12%]">
        <motion.img
          src={cupcakeImg}
          alt="Cupcake"
          className="w-28 md:w-44 floating drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        />
      </motion.div>

      <motion.div style={{ y: y3 }} className="absolute top-[15%] right-[6%] md:right-[14%]">
        <motion.img
          src={cakeImg}
          alt="Cake"
          className="w-32 md:w-48 floating-delay-1 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        />
      </motion.div>

      <motion.div style={{ y: y2 }} className="absolute bottom-[15%] left-[15%] md:left-[22%]">
        <motion.img
          src={brownieImg}
          alt="Brownie"
          className="w-24 md:w-36 floating-delay-2 drop-shadow-2xl"
          initial={{ opacity: 0, scale: 0.5, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
        />
      </motion.div>

      {/* Center content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-6 max-w-3xl">
        <motion.p
          className="font-body text-sm md:text-base tracking-[0.3em] uppercase text-muted-foreground mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Premium Desserts
        </motion.p>
        <motion.h1
          className="font-display text-6xl md:text-8xl lg:text-9xl tracking-tight text-foreground leading-[0.9]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          Flavoured
          <br />
          <span className="italic text-blush">Circle</span>
        </motion.h1>
        <motion.p
          className="mt-6 font-body text-base md:text-lg text-muted-foreground max-w-md mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          Where every bite is a masterpiece crafted with passion and the finest ingredients.
        </motion.p>
        <motion.div
          className="mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <motion.a
            href="#menu"
            className="inline-block font-body text-sm tracking-[0.2em] uppercase border-b-2 border-foreground pb-1 text-foreground hover:border-blush hover:text-chocolate transition-colors duration-300"
            whileHover={{ y: -2 }}
          >
            Explore Menu
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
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
