import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const ids = links.map(l => l.href.slice(1))
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if (el && el.getBoundingClientRect().top <= 100) {
          setActive(ids[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const linkStyle = (isActive) => ({
    padding: '6px 12px',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: 500,
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    color: isActive ? '#f97316' : '#9ca3af',
    background: isActive ? 'rgba(249,115,22,0.1)' : 'transparent',
  })

  const mobileLinkStyle = (isActive) => ({
    display: 'block',
    padding: '10px 12px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: 500,
    textDecoration: 'none',
    color: isActive ? '#f97316' : '#9ca3af',
    background: isActive ? 'rgba(249,115,22,0.1)' : 'transparent',
  })

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
          {/* Logo */}
          <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
            <div style={{
              width: '36px', height: '36px', borderRadius: '8px',
              background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: '#f97316', fontWeight: 700, fontSize: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>J</span>
            </div>
            <span style={{ color: '#f0f0f0', fontWeight: 600, fontSize: '16px', fontFamily: "'Space Grotesk', sans-serif" }}>
              Jithin<span style={{ color: '#f97316' }}>.</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="nav-desktop-links" style={{ alignItems: 'center', gap: '4px' }}>
            {links.map(l => (
              <a key={l.name} href={l.href} style={linkStyle(active === l.href.slice(1))}>{l.name}</a>
            ))}
          </div>

          {/* CTA + Mobile btn */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <a href="#contact" className="nav-desktop-cta" style={{
              padding: '8px 16px', background: '#f97316', color: '#fff',
              borderRadius: '8px', fontSize: '13px', fontWeight: 600,
              textDecoration: 'none', transition: 'background 0.2s',
            }}>
              Hire Me
            </a>
            <button
              onClick={() => setOpen(!open)}
              className="nav-mobile-btn"
              style={{ padding: '8px', borderRadius: '6px', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', display: 'block' }}
            >
              {open ? <HiX size={22} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="nav-mobile-menu"
            style={{ backgroundColor: '#111118', borderBottom: '1px solid rgba(255,255,255,0.06)', overflow: 'hidden' }}
          >
            <div style={{ padding: '12px 24px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {links.map(l => (
                <a key={l.name} href={l.href} onClick={() => setOpen(false)} style={mobileLinkStyle(active === l.href.slice(1))}>{l.name}</a>
              ))}
              <a href="#contact" onClick={() => setOpen(false)} style={{
                display: 'block', marginTop: '8px', padding: '10px 12px',
                background: '#f97316', color: '#fff', borderRadius: '8px',
                fontSize: '14px', fontWeight: 600, textAlign: 'center', textDecoration: 'none',
              }}>
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}