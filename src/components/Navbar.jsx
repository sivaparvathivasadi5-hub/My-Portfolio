import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolio } from '../data/portfolio.js';
import { ThemeToggle } from './ThemeToggle.jsx';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return <header className="site-header" id="top">
    <a className="brand" href="#home" aria-label={`${portfolio.name} home`}>VS<span>.</span></a>
    <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
      {portfolio.navigation.map(({ label, href }) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      <a href="#contact" className="nav-contact" onClick={() => setMenuOpen(false)}>Let’s connect <ArrowUpRight size={14} /></a>
    </nav>
    <ThemeToggle />
    <button type="button" className="menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
  </header>;
}
