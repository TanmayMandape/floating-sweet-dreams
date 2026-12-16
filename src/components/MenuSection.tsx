import { motion, AnimatePresence } from "framer-motion";
import { useState, useMemo } from "react";
import MenuGroup from "./MenuGroup";
import MenuItem from "./MenuItem";
import SearchBar from "./SearchBar";

/* ─── Category definitions ─── */
const categories = [
  "All",
  "Cakes",
  "Cheesecake",
  "Brownie",
  "Tea Time Cakes",
  "Doughnuts & Bombolonae",
] as const;
type Category = (typeof categories)[number];

/* ─── Grouped menu data ─── */
interface ItemDef {
  name: string;
  price?: string;
  tag?: string;
  chefSpecial?: boolean;
}

interface GroupDef {
  title: string;
  items: ItemDef[];
}

interface CategoryDef {
  category: Exclude<Category, "All">;
  groups: GroupDef[];
}

const menuData: CategoryDef[] = [
  {
    category: "Cakes",
    groups: [
      {
        title: "Chocolate Based",
        items: [
          { name: "Chocolate Mousse", price: "200 / 380" },
          { name: "Belgium Chocolate", price: "220 / 430", chefSpecial: true },
          { name: "Chocolate Truffle", price: "250 / 550", chefSpecial: true },
          { name: "Gooey Chocolate", price: "260 / 580" },
          { name: "Choco Chips", price: "220 / 400" },
          { name: "Oreo", price: "220 / 400" },
          { name: "KitKat", price: "220 / 400" },
        ],
      },
      {
        title: "Fruity Flavours",
        items: [
          { name: "Pineapple", price: "180 / 330" },
          { name: "Strawberry", price: "200 / 380" },
          { name: "Blueberry", price: "230 / 430" },
          { name: "Black Currant", price: "180 / 350" },
          { name: "Mix Fruit", price: "230 / 450", chefSpecial: true },
          { name: "Black Forest", price: "180 / 330" },
          { name: "White Forest", price: "180 / 330" },
        ],
      },
      {
        title: "Nutty & Caramel",
        items: [
          { name: "Walnut Crunch", price: "250 / 550" },
          { name: "Roasted Almond", price: "230 / 480" },
          { name: "Hazelnut", price: "260 / 600" },
          { name: "Nutella", price: "240 / 500", chefSpecial: true },
          { name: "Ferrero Rocher", price: "260 / 550" },
          { name: "Butterscotch", price: "200 / 380", chefSpecial: true },
          { name: "Coffee Caramel", price: "230 / 450" },
          { name: "Salted Caramel", price: "240 / 460" },
          { name: "Biscoff", price: "300 / 650" },
        ],
      },
      {
        title: "Premium & Indian",
        items: [
          { name: "Royal Rasmalai", price: "220 / 420" },
          { name: "Kesar Pista", price: "220 / 450" },
          { name: "Paan Masala", price: "220 / 380" },
          { name: "Gulkand", price: "200 / 350" },
          { name: "Honey Rose", price: "170 / 330", chefSpecial: true },
          { name: "Kulfi Falooda", price: "200 / 350" },
          { name: "Casata", price: "200 / 400" },
          { name: "Red Velvet", price: "260 / 550", chefSpecial: true },
          { name: "Tiramisu", price: "280 / 600" },
        ],
      },
    ],
  },
  {
    category: "Cheesecake",
    groups: [
      {
        title: "Cheesecake Flavours",
        items: [
          { name: "Strawberry",price: "280 / 600" },
          { name: "Blueberry",price: "330 / 650" },
          { name: "Chocolate",price: "280 / 600" },
          { name: "Double Chocolate Brownie",price: "300 / 600" },
          { name: "Caramel",price: "300 / 650" },
          { name: "Nutella",price: "300 / 650" },
          { name: "Hazelnut",price: "350 / 700" },
          { name: "Biscoff",price: "350 / 700" },
        ],
      },
    ],
  },
  {
    category: "Brownie",
    groups: [
      {
        title: "Brownie Flavours",
        items: [
          { name: "Chocolate Brownie",price: "280 / 500" },
          { name: "Double Chocolate Brownie",price: "300 / 600" },
          { name: "Nutella",price: "350 / 700" },
          { name: "Choco Walnut",price: "350 / 700" },
          { name: "Oreo",price: "330 / 650" },
          { name: "Biscoff",price: "350 / 700" },
          { name: "Cheesecake Brownie",price: "350 / 750" },
        ],
      },
    ],
  },
  {
    category: "Tea Time Cakes",
    groups: [
      {
        title: "Classic Bakes",
        items: [
          { name: "Vanilla with Nuts",price: "280" },
          { name: "Butter Cake",price: "380" },
          { name: "Mawa Cake",price: "330" },
          { name: "Tutti Fruity",price: "300" },
          { name: "Babka" },
        ],
      },
      {
        title: "Chocolate & Nutty",
        items: [
          { name: "Chocolate",price: "280" },
          { name: "Choco Chip",price: "280" },
          { name: "Chocolate Walnut",price: "350" },
          { name: "Banana Walnut",price: "400" },
          { name: "Chocolate Mousse" },
        ],
      },
      {
        title: "Healthy Options",
        items: [
          { name: "Dates & Walnut",price: "400" },
          { name: "Wheat Jaggery",price: "400" },
          { name: "Ragi Cake", tag: "Gluten Free",price: "400" },
        ],
      },
    ],
  },
  {
    category: "Doughnuts & Bombolonae",
    groups: [
      {
        title: "Doughnuts",
        items: [
          { name: "Chocolate" },
          { name: "Milk Chocolate" },
          { name: "White Chocolate" },
          { name: "Sugar Cinnamon" },
        ],
      },
      {
        title: "Bomboloni",
        items: [
          { name: "Vanilla",price: "50" },
          { name: "Chocolate",price: "50" },
          { name: "Chocolate Mousse",price: "50" },
          { name: "Biscoff",price: "80" },
          { name: "Hazelnut",price: "60" },
          { name: "Nutella",price: "70" },
          { name: "Choco Chips",price: "60" },
          { name: "Strawberry",price: "65" },
          { name: "Blueberry",price: "70" },
        ],
      },
    ],
  },
];

/* ─── Flat list for search ─── */
interface FlatItem {
  name: string;
  category: Exclude<Category, "All">;
  group: string;
  price?: string;
  tag?: string;
  chefSpecial?: boolean;
}

const flatItems: FlatItem[] = menuData.flatMap((cat) =>
  cat.groups.flatMap((grp) =>
    grp.items.map((item) => ({
      name: item.name,
      category: cat.category,
      group: grp.title,
      price: item.price,
      tag: item.tag,
      chefSpecial: item.chefSpecial,
    }))
  )
);

/* ─── Component ─── */
const MenuSection = () => {
  const [active, setActive] = useState<Category>("All");
  const [searchQuery, setSearchQuery] = useState("");

  /* Search results */
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return null;
    return flatItems.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.tag && item.tag.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  /* Active category data */
  const activeCategoryData = useMemo(() => {
    if (active === "All") return menuData;
    return menuData.filter((c) => c.category === active);
  }, [active]);

  const handleCategoryClick = (cat: Category) => {
    setActive(cat);
    if (searchQuery) setSearchQuery("");
  };

  /* Render grouped accordions (normal view) */
  const renderCategory = (catDef: CategoryDef, showCategoryTitle: boolean) => {
    const hasChefSpecials = catDef.groups.some((g) =>
      g.items.some((i) => i.chefSpecial)
    );

    return (
    <div key={catDef.category} className="mb-7 last:mb-0">
      <div className="glass-panel rounded-3xl overflow-hidden">
        {showCategoryTitle && (
          <div className="px-5 sm:px-6 pt-5 pb-2">
            <h3 className="font-display text-xl sm:text-2xl text-foreground" style={{ letterSpacing: "0.02em" }}>
              {catDef.category}
            </h3>
          </div>
        )}
        {hasChefSpecials && (
          <p className="px-5 sm:px-6 pb-2 pt-1 font-body text-[11px] sm:text-xs tracking-wide text-muted-foreground/50">
            👨‍🍳 Chef's Special — Recommended favourites
          </p>
        )}
        {catDef.category === "Cakes" && (
          <div className="w-full flex justify-end pr-4 sm:pr-5 mt-2 mb-1">
            <span className="font-body text-[12px] sm:text-[13px] font-semibold tracking-wide text-muted-foreground/65 mr-1 sm:mr-1">
              Bento / Half KG
            </span>
          </div>
        )}
        {catDef.groups.map((grp, gi) => (
          <MenuGroup
            key={grp.title}
            title={grp.title}
            items={grp.items}
            defaultOpen={gi === 0}
          />
        ))}
      </div>
    </div>
  );
  };

  /* Render flat search results grouped by category */
  const renderSearchResults = (results: FlatItem[]) => {
    const grouped: Record<string, FlatItem[]> = {};
    for (const item of results) {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    }

    return Object.entries(grouped).map(([category, items]) => (
      <div key={category} className="mb-6 last:mb-0">
        <div className="glass-panel rounded-3xl overflow-hidden">
          <div className="px-5 sm:px-6 pt-5 pb-2">
            <h3 className="font-display text-lg sm:text-xl text-foreground tracking-tight">
              {category}
            </h3>
            <p className="font-body text-xs text-muted-foreground/50 mt-0.5">
              {items.length} {items.length === 1 ? "match" : "matches"}
            </p>
          </div>
          <div className="pb-2">
            {items.map((item, i) => (
              <MenuItem
                key={`${item.category}-${item.name}-${i}`}
                name={item.name}
                index={i}
                price={item.price}
                tag={item.tag}
                chefSpecial={item.chefSpecial}
              />
            ))}
          </div>
        </div>
      </div>
    ));
  };

  return (
    <section id="menu" className="relative py-20 md:py-32 px-4 sm:px-6">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-72 md:w-80 h-72 md:h-80 rounded-full bg-sage/10 blob floating-drift pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-52 md:w-60 h-52 md:h-60 rounded-full bg-blush/10 blob floating-drift-delay pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-40 h-40 rounded-full bg-blush/5 blob floating-slow pointer-events-none" />

      <div className="relative z-10 max-w-2xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-10 md:mb-14"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-body text-xs sm:text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">
            Our Selection
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-foreground">
            The Menu
          </h2>
        </motion.div>

        {/* Search bar — sticky on mobile */}
        <div className="sticky top-2 z-30 mb-6 md:mb-8">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Category filters — horizontally scrollable */}
        <motion.div
          className="flex justify-start sm:justify-center mb-8 md:mb-10 sticky top-[72px] sm:top-[68px] z-20"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div
            className="glass-panel rounded-full p-1 sm:p-1.5 flex gap-0.5 sm:gap-1 overflow-x-auto category-scroll mx-auto max-w-full"
            style={{ scrollSnapType: "x mandatory" }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className="relative px-3 sm:px-4 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-body tracking-wide shrink-0 min-h-[40px] sm:min-h-[44px] whitespace-nowrap"
                style={{ scrollSnapAlign: "center", transition: "all 0.3s ease-in-out" }}
              >
                {active === cat && !searchQuery && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 rounded-full"
                    style={{
                      background: "hsl(var(--foreground))",
                      boxShadow: "0 4px 14px -2px rgba(80, 40, 30, 0.25)",
                    }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 ${
                    active === cat && !searchQuery
                      ? "text-primary-foreground"
                      : "text-foreground"
                  }`}
                  style={{ transition: "color 0.3s ease-in-out" }}
                >
                  {cat}
                </span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Menu content */}
        <AnimatePresence mode="wait">
          {searchResults !== null ? (
            /* ── Search results view ── */
            searchResults.length > 0 ? (
              <motion.div
                key={`search-${searchQuery}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                {renderSearchResults(searchResults)}
              </motion.div>
            ) : (
              <motion.div
                key="no-results"
                className="text-center py-20"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
                <motion.div
                  className="w-20 h-20 mx-auto mb-6 rounded-full bg-blush/20 flex items-center justify-center"
                  animate={{ scale: [1, 1.06, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="text-3xl">🧁</span>
                </motion.div>
                <h3 className="font-display text-xl md:text-2xl text-foreground mb-2">
                  No treats found
                </h3>
                <p className="font-body text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                  We couldn't find any desserts matching "{searchQuery}". Try a different search!
                </p>
              </motion.div>
            )
          ) : (
            /* ── Normal accordion view ── */
            <motion.div
              key={`cat-${active}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {activeCategoryData.map((catDef) =>
                renderCategory(catDef, active === "All")
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default MenuSection;
