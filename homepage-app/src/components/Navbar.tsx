import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a className="logo" href="#">Brand</a>
        <nav className="desktop-nav">
          <a href="#features">Features</a>
          <a href="#testimonials">Testimonials</a>
          <a href="#contact">Contact</a>
          <button className="btn-primary">Get Started</button>
        </nav>
        <button aria-label="Menu" className="hamburger" onClick={() => setOpen(v => !v)}>
          <span />
          <span />
          <span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <a onClick={() => setOpen(false)} href="#features">Features</a>
            <a onClick={() => setOpen(false)} href="#testimonials">Testimonials</a>
            <a onClick={() => setOpen(false)} href="#contact">Contact</a>
            <button className="btn-primary full" onClick={() => setOpen(false)}>Get Started</button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
