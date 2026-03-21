import { motion } from "framer-motion";
import { useState, useCallback } from "react";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  index: number;
}

const MenuCard = ({ name, description, price, image, index }: MenuCardProps) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX((y - centerY) / 15);
    setRotateY((centerX - x) / 15);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setRotateX(0);
    setRotateY(0);
    setIsHovered(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  return (
    <motion.div
      className="perspective-1000"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <motion.div
        className="glass-card overflow-hidden cursor-pointer group"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(${isHovered ? -8 : 0}px)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
        }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.97 }}
      >
        {/* Image area */}
        <div className="relative h-52 sm:h-56 md:h-64 overflow-hidden flex items-center justify-center p-6">
          {/* Subtle glow behind image */}
          <div
            className="absolute w-32 h-32 rounded-full opacity-40 blur-3xl pointer-events-none"
            style={{
              background: "radial-gradient(circle, hsla(0, 22%, 86%, 0.6), transparent 70%)",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              animation: "pulse-glow 4s ease-in-out infinite",
            }}
          />

          <motion.img
            src={image}
            alt={name}
            className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48 object-contain glow-image"
            style={{
              transform: `translateZ(20px)`,
            }}
            whileHover={{ scale: 1.08, rotate: 3 }}
            transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          />

          {/* Light reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-5 md:p-6 pt-3 md:pt-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-lg md:text-xl text-foreground leading-tight tracking-[-0.01em]">
              {name}
            </h3>
            <span className="font-display text-xl md:text-2xl text-blush shrink-0 tracking-tight">
              {price}
            </span>
          </div>
          <p className="mt-2.5 font-body text-[13px] md:text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MenuCard;
