import { motion } from "framer-motion";
import { useState } from "react";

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

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    setRotateX((y - centerY) / 12);
    setRotateY((centerX - x) / 12);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      className="perspective-1000"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <motion.div
        className="glass-card rounded-2xl overflow-hidden cursor-pointer group"
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transformStyle: "preserve-3d",
          transition: "transform 0.15s ease-out",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
      >
        {/* Image */}
        <div className="relative h-56 md:h-64 overflow-hidden bg-cream/50 flex items-center justify-center p-4">
          <motion.img
            src={image}
            alt={name}
            className="w-40 h-40 md:w-48 md:h-48 object-contain drop-shadow-lg"
            whileHover={{ scale: 1.1, rotate: 3 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          {/* Light reflection overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-5 md:p-6">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg md:text-xl text-foreground leading-tight">
              {name}
            </h3>
            <span className="font-display text-lg text-blush shrink-0">{price}</span>
          </div>
          <p className="mt-2 font-body text-sm text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MenuCard;
