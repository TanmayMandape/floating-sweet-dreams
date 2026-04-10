import { motion } from "framer-motion";

interface MenuItemProps {
  name: string;
  index: number;
  tag?: string;
  chefSpecial?: boolean;
  price?: string;
}

const MenuItem = ({ name, index, tag, chefSpecial, price }: MenuItemProps) => {
  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.4) }}
    >
      <motion.div
        className={`flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl transition-colors duration-300 cursor-default ${
          chefSpecial ? "bg-blush/[0.07]" : ""
        }`}
        whileHover={{
          backgroundColor: chefSpecial
            ? "hsla(0, 22%, 86%, 0.18)"
            : "hsla(33, 50%, 95%, 0.5)",
        }}
        whileTap={{ scale: 0.985 }}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Decorative dot or chef emoji */}
          {chefSpecial ? (
            <span className="text-sm shrink-0 leading-none" aria-hidden="true">👨‍🍳</span>
          ) : (
            <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-blush opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
          )}

          {/* Item name */}
          <span
            className={`font-body text-[15px] sm:text-base tracking-wide truncate ${
              chefSpecial
                ? "text-foreground font-semibold"
                : "text-foreground"
            }`}
          >
            {name}
          </span>
        </div>

        {/* Tags and Price */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-3">
          {tag && (
            <span className="text-[10px] sm:text-[11px] font-body tracking-[0.15em] uppercase text-muted-foreground/60 bg-blush/10 px-2.5 py-1 rounded-full">
              {tag}
            </span>
          )}
          {price && (
            <span className="font-body text-[13px] sm:text-sm tracking-wide text-muted-foreground whitespace-nowrap">
              {price}
            </span>
          )}
        </div>
      </motion.div>

      {/* Separator */}
      <div className="mx-4 sm:mx-5 h-px bg-border/30" />
    </motion.div>
  );
};

export default MenuItem;
