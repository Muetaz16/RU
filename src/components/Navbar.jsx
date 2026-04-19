import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Shield, Home, Info, Mail, FileText, Menu, X, ArrowLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/logo.jpg';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    closeMenu();
  }, [location]);

  const navLinks = [
    { to: "/", icon: <Home size={20} />, label: "الرئيسية" },
    { to: "/about", icon: <Info size={20} />, label: "من نحن" },
    { to: "/news", icon: <FileText size={20} />, label: "الأخبار" },
    { to: "/contact", icon: <Mail size={20} />, label: "اتصل بنا" },
  ];

  const menuVariants = {
    closed: { opacity: 0, scale: 0.95, y: -20, transition: { duration: 0.2 } },
    open: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, staggerChildren: 0.1, delayChildren: 0.1 } }
  };

  const itemVariants = {
    closed: { opacity: 0, x: -20 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <nav className={`glass-nav ${isScrolled ? 'scrolled' : ''}`}>
      <div className="premium-container nav-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              overflow: 'hidden',
              border: '2px solid rgba(251, 186, 0, 0.45)',
              boxShadow: 'var(--shadow-sm)',
              background: 'white'
            }}
          >
            <img src={logo} alt="World Youth Festival Libya" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </motion.div>
          <div className="nav-brand">
            <h1 style={{ fontSize: '1.1rem', margin: 0, fontWeight: 900, color: 'var(--secondary)', lineHeight: 1.2 }}>World Youth Festival Libya</h1>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.75rem', fontWeight: 700 }}>اللجنة الوطنية الليبية</p>
          </div>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Toggle Menu">
          {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
        </button>
        
        {/* Desktop Nav */}
        <div className="nav-links">
          {navLinks.map((link) => (
            <NavLink 
              key={link.to} 
              to={link.to} 
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              {link.icon} {link.label}
            </NavLink>
          ))}
          <NavLink to="/admin" className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.7rem 1.5rem', marginLeft: '1rem', color: '#1f2937' }}>
            <Shield size={18} /> الإدارة
          </NavLink>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="nav-links mobile-open"
            >
              {navLinks.map((link) => (
                <motion.div key={link.to} variants={itemVariants} style={{ width: '100%' }}>
                  <NavLink 
                    to={link.to} 
                    onClick={closeMenu}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      gap: '1rem',
                      padding: '1.5rem',
                      borderRadius: '20px',
                      background: location.pathname === link.to ? 'rgba(251, 186, 0, 0.1)' : 'transparent'
                    }}
                  >
                    {link.icon} {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <motion.div variants={itemVariants} style={{ width: '100%', marginTop: 'auto', paddingTop: '2rem' }}>
                <NavLink 
                  to="/admin" 
                  onClick={closeMenu}
                  className="btn-primary" 
                  style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '0.8rem', 
                    padding: '1.2rem', 
                    color: '#1f2937',
                    fontSize: '1.2rem',
                    borderRadius: '24px',
                    width: '100%'
                  }}
                >
                  <Shield size={24} /> دخول المسؤولين
                </NavLink>
              </motion.div>
              
              <motion.button 
                variants={itemVariants}
                onClick={closeMenu}
                style={{
                  marginTop: '2rem',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontSize: '1rem',
                  fontWeight: 700
                }}
              >
                <ArrowLeft size={18} /> إغلاق القائمة
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;
