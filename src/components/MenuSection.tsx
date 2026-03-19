import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import MenuCard from "./MenuCard";

import cupcakeHero from "@/assets/cupcake-hero.png";
import cupcake2 from "@/assets/cupcake2.png";
import cakeHero from "@/assets/cake-hero.png";
import cake2 from "@/assets/cake2.png";
import cake3 from "@/assets/cake3.png";
import cheesecake1 from "@/assets/cheesecake1.png";
import cheesecake2 from "@/assets/cheesecake2.png";
import brownieHero from "@/assets/brownie-hero.png";
import brownie2 from "@/assets/brownie2.png";

const categories = ["All", "Cakes", "Cheesecake", "Brownie"] as const;
type Category = (typeof categories)[number];

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  category: Category;
}

const menuItems: MenuItem[] = [
  {
    name: "Chocolate Ganache Tower",
    description: "Rich layers of Belgian chocolate with dark ganache and fresh berries",
    price: "$14",
    image: cakeHero,
    category: "Cakes",
  },
  {
    name: "Strawberry Shortcake",
    description: "Light vanilla sponge layered with cream and fresh strawberries",
    price: "$12",
    image: cake2,
    category: "Cakes",
  },
  {
    name: "Rose Buttercream Cake",
    description: "Delicate vanilla bean cake with hand-piped pastel buttercream roses",
    price: "$16",
    image: cake3,
    category: "Cakes",
  },
  {
    name: "Pink Velvet Cupcake",
    description: "Signature pink frosting with edible gold leaf and vanilla bean base",
    price: "$6",
    image: cupcakeHero,
    category: "Cakes",
  },
  {
    name: "Red Velvet Dream",
    description: "Classic red velvet with cream cheese frosting and velvet crumbles",
    price: "$6",
    image: cupcake2,
    category: "Cakes",
  },
  {
    name: "Berry Bliss Cheesecake",
    description: "New York style with mixed berry compote and graham cracker crust",
    price: "$11",
    image: cheesecake1,
    category: "Cheesecake",
  },
  {
    name: "Matcha Dream Cheesecake",
    description: "Japanese matcha with white chocolate drizzle and biscuit base",
    price: "$13",
    image: cheesecake2,
    category: "Cheesecake",
  },
  {
    name: "Classic Fudge Brownie",
    description: "Dense, fudgy chocolate brownie with a perfectly crackly top",
    price: "$7",
    image: brownieHero,
    category: "Brownie",
  },
  {
    name: "Salted Caramel Brownie",
    description: "Walnut brownie with sea salt flakes and buttery caramel drizzle",
    price: "$8",
    image: brownie2,
    category: "Brownie",
  },
];

const MenuSection = () => {
  const [active, setActive] = useState<Category>("All");

  const filtered =
    active === "All" ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="relative py-24 md:py-32 px-6">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-sage/10 blob floating-slow pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-60 h-60 rounded-full bg-blush/10 blob floating-delay-1 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">
            Our Selection
          </p>
          <h2 className="font-display text-4xl md:text-6xl text-foreground">The Menu</h2>
        </motion.div>

        {/* Category filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-14 sticky top-4 z-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="glass-panel rounded-full p-1.5 flex gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="relative px-5 py-2 rounded-full text-sm font-body tracking-wide transition-colors duration-300"
              >
                {active === cat && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    active === cat ? "text-primary-foreground" : "text-foreground"
                  }`}
                >
                  {cat}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filtered.map((item, i) => (
              <MenuCard
                key={item.name}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
                index={i}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
