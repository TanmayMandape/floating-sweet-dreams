import { motion } from "framer-motion";
import { useCallback, useRef } from "react";

interface MenuItemProps {
  name: string;
  index: number;
  tag?: string;
  chefSpecial?: boolean;
  price?: string;
}

const MenuItem = ({ name, index, tag, chefSpecial, price }: MenuItemProps) => {
  const rowRef = useRef<HTMLDivElement>(null);

  /* Tap highlight — fires on touch/click */
  const handleTap = useCallback(() => {
    const el = rowRef.current;
    if (!el) return;
    el.style.animation = "none";
    // Force reflow to restart animation
    void el.offsetWidth;
    el.style.animation = "tap-highlight 0.4s ease-out";
  }, []);

  return (
    <motion.div
      className="group"
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94], delay: Math.min(index * 0.04, 0.35) }}
    >
      <motion.div
        ref={rowRef}
        className={`flex items-center justify-between px-4 sm:px-5 py-3.5 sm:py-4 rounded-2xl cursor-default ${
          chefSpecial ? "bg-blush/[0.07]" : ""
        }`}
        style={{ transition: "all 0.3s ease-in-out" }}
        whileHover={{
          backgroundColor: chefSpecial
            ? "hsla(0, 22%, 86%, 0.18)"
            : "hsla(33, 50%, 95%, 0.5)",
        }}
        whileTap={{ scale: 0.98 }}
        onTap={handleTap}
      >
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          {/* Decorative dot or chef emoji */}
          {chefSpecial ? (
            <span className="text-sm shrink-0 leading-none" aria-hidden="true">👨‍🍳</span>
          ) : (
            <span className="w-1.5 h-1.5 rounded-full shrink-0 bg-blush opacity-50 group-hover:opacity-100" style={{ transition: "opacity 0.3s ease-in-out" }} />
          )}

          {/* Item name */}
          <span
            className={`font-body text-[15px] sm:text-base leading-snug truncate ${
              chefSpecial
                ? "text-foreground font-semibold tracking-wide"
                : "text-foreground tracking-wide"
            }`}
          >
            {name}
          </span>
        </div>

        {/* Tags and Price */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0 ml-3">
          {tag && (
            <span className="text-[10px] sm:text-[11px] font-body tracking-[0.15em] uppercase text-muted-foreground/60 bg-blush/10 px-2.5 py-1 rounded-full" style={{ transition: "all 0.3s ease-in-out" }}>
              {tag}
            </span>
          )}
          {price && (
            <span
              className="font-body text-[13px] sm:text-sm tracking-wide text-muted-foreground/70 whitespace-nowrap tabular-nums text-right"
              style={{ minWidth: "5.5rem", fontVariantNumeric: "tabular-nums" }}
            >
              {price}
            </span>
          )}
        </div>
      </motion.div>

      {/* Separator */}
      <div className="mx-5 sm:mx-6 h-px bg-border/15" />
    </motion.div>
  );
};

export default MenuItem;
