import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { navigationItems, siteMeta } from '../data';

export const Layout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand" onClick={() => setIsMobileMenuOpen(false)}>
          {siteMeta.name}
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigationItems.map((item) => (
            <Link key={item.path} to={item.path} className={isActive(item.path) ? 'active' : ''}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link to="/contact" className="header-contact">
          Contact
        </Link>

        <button
          type="button"
          className="mobile-menu-button"
          aria-label={isMobileMenuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((open) => !open)}
        >
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {isMobileMenuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[...navigationItems, { path: '/contact', label: 'Contact' }].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={isActive(item.path) ? 'active' : ''}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}

      <main>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <Link to="/" className="brand">
            {siteMeta.name}
          </Link>
          <p>{siteMeta.title} - static local design lab</p>
        </div>
        <Link to="/contact">Contact status</Link>
      </footer>
    </div>
  );
};
