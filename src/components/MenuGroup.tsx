import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import MenuItem from "./MenuItem";

interface MenuGroupProps {
  title: string;
  items: { name: string; tag?: string; chefSpecial?: boolean; price?: string }[];
  defaultOpen?: boolean;
  startIndex?: number;
}

const MenuGroup = ({ title, items, defaultOpen = false, startIndex = 0 }: MenuGroupProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border/15 last:border-b-0">
      {/* Group header — toggle */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-5 sm:px-6 py-4 sm:py-[1.125rem] group/header cursor-pointer"
        style={{ transition: "all 0.3s ease-in-out" }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-center gap-3">
          <span className="font-display text-base sm:text-lg text-foreground tracking-normal" style={{ letterSpacing: "0.02em" }}>
            {title}
          </span>
          <span className="text-[10px] sm:text-[11px] font-body tracking-wider text-muted-foreground/35">
            {items.length}
          </span>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <ChevronDown
            className="w-4 h-4 text-muted-foreground/40 group-hover/header:text-foreground"
            style={{ transition: "color 0.3s ease-in-out" }}
          />
        </motion.div>
      </motion.button>

      {/* Collapsible items */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] },
              opacity: { duration: 0.25, ease: "easeInOut" },
            }}
            className="overflow-hidden"
            style={{ willChange: "height, opacity" }}
          >
            <div className="pb-3">
              {items.map((item, i) => (
                <MenuItem
                  key={`${title}-${item.name}-${i}`}
                  name={item.name}
                  index={startIndex + i}
                  tag={item.tag}
                  chefSpecial={item.chefSpecial}
                  price={item.price}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MenuGroup;
