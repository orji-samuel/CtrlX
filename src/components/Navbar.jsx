
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logoblack from "../assets/logoblack.png";
import { AnimatePresence, motion } from "motion/react";
const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Products", path: "/products" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/85 text-white backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-3 text-2xl font-bold tracking-tight"
        >
          <img
            src={logoblack}
            alt="Ctrl X"
            className="h-9 w-9 object-contain"
          />
          <span>
            CTRL<span className="text-neutral-500">X</span>
          </span>
        </Link>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm transition-colors duration-300 ${
                  isActive
                    ? "text-white"
                    : "text-neutral-500 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <Link
          to="/contact"
          className="hidden rounded-full bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-neutral-300 md:block"
        >
          Get in touch ↗
        </Link>

        <motion.button
            whileTap={{ scale: 0.8, rotate: 90 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl text-white md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            >
            {menuOpen ? "×" : "☰"}
         </motion.button>
      </nav>

      <AnimatePresence initial={false}>
  {menuOpen && (
    <motion.div
      key="mobile-menu"
      initial={{
        opacity: 0,
        height: 0,
        y: -12,
      }}
      animate={{
        opacity: 1,
        height: "auto",
        y: 0,
      }}
      exit={{
        opacity: 0,
        height: 0,
        y: -12,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      className="overflow-hidden border-t border-white/10 bg-black px-6 md:hidden"
    >
      <div className="flex flex-col gap-7 py-8">
                {links.map((link, index) => (
                <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                    delay: index * 0.07,
                    duration: 0.3,
                    }}
                >
                    <NavLink
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                        `text-base ${
                        isActive
                            ? "text-white"
                            : "text-neutral-500"
                        }`
                    }
                    >
                    {link.name}
                    </NavLink>
                </motion.div>
                ))}

        </div>
            </motion.div>
        )}
        </AnimatePresence>
    </header>
  );
}

export default Navbar;
