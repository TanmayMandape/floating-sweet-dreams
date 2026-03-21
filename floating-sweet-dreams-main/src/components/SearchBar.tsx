import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useState, useRef } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar = ({ value, onChange }: SearchBarProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleClear = () => {
    onChange("");
    inputRef.current?.focus();
  };

  return (
    <motion.div
      className="w-full max-w-lg mx-auto mb-8 px-1"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.15 }}
    >
      <motion.div
        className="glass-search flex items-center gap-3 px-5 py-3.5 md:py-3"
        animate={{
          scale: isFocused ? 1.02 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Search icon */}
        <Search
          className="w-[18px] h-[18px] shrink-0 text-muted-foreground/60 transition-colors duration-300"
          style={{
            color: isFocused ? "hsl(var(--foreground))" : undefined,
          }}
        />

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Search flavours..."
          className="flex-1 bg-transparent outline-none font-body text-sm md:text-base text-foreground placeholder:text-muted-foreground/50 min-w-0"
          id="menu-search"
        />

        {/* Clear button */}
        {value && (
          <motion.button
            onClick={handleClear}
            className="shrink-0 w-7 h-7 rounded-full flex items-center justify-center bg-foreground/5 hover:bg-foreground/10 transition-colors duration-200"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2 }}
            whileTap={{ scale: 0.85 }}
            aria-label="Clear search"
          >
            <X className="w-3.5 h-3.5 text-muted-foreground" />
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  );
};

export default SearchBar;
