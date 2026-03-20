import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name:"Home",     href:"#home",     id:"home"     },
  { name:"About",    href:"#about",    id:"about"    },
  { name:"Skills",   href:"#skills",   id:"skills"   },
  { name:"Projects", href:"#projects", id:"projects" },
  { name:"Contact",  href:"#contact",  id:"contact"  },
];

const Navbar = () => {
  const [scrolled,  setScrolled]  = useState(false);
  const [active,    setActive]    = useState("home");
  const [menuOpen,  setMenuOpen]  = useState(false);

  /* Highlight active section based on scroll position */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      for (let i = links.length - 1; i >= 0; i--) {
        const el = document.getElementById(links[i].id);
        if (el && window.scrollY >= el.offsetTop - 200) { setActive(links[i].id); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (href, id) => {
    setActive(id);
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior:"smooth" });
  };

  const navBg = scrolled
    ? "bg-background/85 backdrop-blur-xl border border-border shadow-lg shadow-primary/10"
    : "bg-white/5 backdrop-blur-md border border-white/10";

  return (
    <>
      <motion.nav
        initial={{ y:-80, opacity:0 }}
        animate={{ y:0, opacity:1 }}
        transition={{ duration:.6, ease:"easeOut" }}
        aria-label="Main navigation"
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full ${navBg}`}
        style={{ transition:"background .3s,box-shadow .3s" }}>

        {/* Desktop pill nav */}
        <ul className="hidden md:flex gap-1 items-center" role="list">
          {links.map(link => (
            <li key={link.name}>
              <button onClick={() => handleNav(link.href, link.id)}
                aria-current={active === link.id ? "page" : undefined}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200
                            ${active===link.id ? "text-white" : "text-muted-foreground hover:text-foreground"}`}>
                {active===link.id && (
                  <motion.span layoutId="nav-pill"
                    className="absolute inset-0 bg-primary rounded-full"
                    style={{ zIndex:-1 }}
                    transition={{ type:"spring", stiffness:300, damping:30 }} />
                )}
                {link.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger toggle */}
        <button className="md:hidden text-foreground p-1" onClick={() => setMenuOpen(o => !o)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </motion.nav>

      {/* Mobile dropdown menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity:0, y:-10, scale:.97 }}
            animate={{ opacity:1, y:0, scale:1 }}
            exit={{ opacity:0, y:-10, scale:.97 }}
            transition={{ duration:.2, ease:[.22,1,.36,1] }}
            className="fixed top-16 left-4 right-4 z-50 bg-card/95 backdrop-blur-xl
                       border border-border rounded-2xl shadow-2xl p-3"
            role="menu">
            {links.map(link => (
              <button key={link.name} onClick={() => handleNav(link.href, link.id)}
                role="menuitem"
                className={`flex w-full items-center px-4 py-3 rounded-xl text-sm font-medium transition-colors
                            ${active===link.id
                              ? "bg-primary text-white"
                              : "text-muted-foreground hover:text-foreground hover:bg-white/5"}`}>
                {link.name}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
