import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { HiArrowDown } from 'react-icons/hi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'
import { useState } from 'react'

export default function Hero() {
  // This state checks if the image fails to load
  const [imgError, setImgError] = useState(false)

  const btnPrimary = {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    padding: '12px 24px', background: '#f97316', color: '#fff',
    borderRadius: '12px', fontSize: '14px', fontWeight: 600,
    textDecoration: 'none', transition: 'background 0.2s', border: 'none', cursor: 'pointer',
  }
  const btnSecondary = {
    ...btnPrimary, background: 'transparent',
    border: '1px solid rgba(255,255,255,0.1)', color: '#f0f0f0',
  }

  return (
    <section id="home" style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      {/* Background Glows */}
      <div style={{ position: 'absolute', top: '80px', left: '-128px', width: '384px', height: '384px', borderRadius: '50%', background: 'rgba(249,115,22,0.04)', filter: 'blur(120px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '80px', right: '-128px', width: '320px', height: '320px', borderRadius: '50%', background: 'rgba(249,115,22,0.03)', filter: 'blur(100px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px', width: '100%' }}>
        <div className="hero-layout">
          {/* LEFT TEXT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="hero-left"
            style={{ flex: 1, textAlign: 'center' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', marginBottom: '24px' }}
            >
              <span className="anim-pulse" style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#4ade80' }} />
              <span style={{ color: '#f97316', fontSize: '12px', fontWeight: 500 }}>Available for opportunities</span>
            </motion.div>

            <h1 style={{ fontSize: 'clamp(36px, 6vw, 58px)', fontWeight: 700, lineHeight: 1.1, marginBottom: '16px', fontFamily: "'Space Grotesk', sans-serif", color: '#f0f0f0' }}>
              I'm <span style={{ color: '#f97316' }}>Jithin</span><br />Sathyan
            </h1>

            <div style={{ fontSize: 'clamp(18px, 3vw, 24px)', color: '#9ca3af', fontWeight: 300, marginBottom: '20px', height: '32px' }}>
              <TypeAnimation
                sequence={['Software Developer', 2000, 'React.js Developer', 2000, 'MERN Stack Learner', 2000, 'Frontend Enthusiast', 2000]}
                wrapper="span" speed={50} repeat={Infinity}
                style={{ color: '#fb923c' }}
              />
            </div>

            <p style={{ color: '#9ca3af', fontSize: '15px', lineHeight: 1.7, marginBottom: '28px', maxWidth: '448px', marginLeft: 'auto', marginRight: 'auto' }}>
              Passionate developer building clean, responsive, and user-friendly websites that deliver great user experiences.
            </p>

            <div className="hero-btns" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', marginBottom: '28px' }}>
              <a href="#projects" style={btnPrimary}>
                View My Work
                <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
              <a href="#contact" style={btnSecondary}>Get In Touch</a>
            </div>

            <div className="hero-contact" style={{ marginBottom: '20px' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>+91 7994704237</span>
              <span className="hero-contact-sep" style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)' }} />
              <span style={{ fontSize: '12px', color: '#6b7280' }}>jithinsathyan8@gmail.com</span>
            </div>

            <div className="hero-socials" style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
              {[
                { icon: <FaLinkedinIn size={14} />, href: 'https://www.linkedin.com/in/jithin-sathyan' },
                { icon: <FaGithub size={14} />, href: 'https://github.com/JITHINSATHYAN52' },
              ].map(s => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  width: '36px', height: '36px', borderRadius: '8px',
                  background: '#16161f', border: '1px solid rgba(255,255,255,0.07)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#9ca3af', textDecoration: 'none', transition: 'all 0.2s',
                }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* RIGHT — PROFILE PICTURE */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ position: 'relative', flexShrink: 0 }}
          >
            <div style={{ position: 'relative', width: '280px', height: '280px' }}>
              {/* Decorative Rings */}
              <div className="anim-spin" style={{ position: 'absolute', inset: '-12px', borderRadius: '50%', border: '1px solid rgba(249,115,22,0.12)' }} />
              <div className="anim-spin-rev" style={{ position: 'absolute', inset: '-12px', borderRadius: '50%', border: '1px dashed rgba(249,115,22,0.06)' }} />

              {/* Main Image Container */}
              <div style={{ 
                position: 'relative', 
                width: '100%', 
                height: '100%', 
                borderRadius: '50%', 
                overflow: 'hidden', 
                border: '2px solid rgba(249,115,22,0.3)',
                background: '#16161f' // Solid dark bg while loading
              }}>
                
                {/* YOUR ACTUAL IMAGE - No overlay on top */}
                {!imgError ? (
                  <img 
                    src="/profile.jpg" 
                    alt="Jithin Sathyan" 
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover',
                      display: 'block'
                    }} 
                    onError={() => setImgError(true)}
                  />
                ) : (
                  /* FALLBACK - Only appears if image is missing */
                  <div style={{ 
                    width: '100%', 
                    height: '100%', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    background: '#16161f'
                  }}>
                    <span style={{ fontSize: '64px', fontWeight: 700, fontFamily: "'Space Grotesk', sans-serif", color: 'rgba(249,115,22,0.25)' }}>JS</span>
                  </div>
                )}
              </div>

              {/* Floating Badge 1 */}
              <div className="anim-float1" style={{ position: 'absolute', top: '16px', right: '-8px' }}>
                <div style={{ background: 'rgba(22,22,31,0.95)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '8px 12px', backdropFilter: 'blur(8px)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(234,179,8,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg style={{ width: '14px', height: '14px', color: '#facc15' }} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    </div>
                    <div>
                      <p style={{ fontSize: '10px', color: '#6b7280', lineHeight: 1 }}>Expertise</p>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: '#f0f0f0', lineHeight: 1.3, marginTop: '2px' }}>React.js</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="anim-float2" style={{ position: 'absolute', bottom: '32px', left: '-8px' }}>
                <div style={{ background: 'rgba(22,22,31,0.95)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '12px', padding: '8px 12px', backdropFilter: 'blur(8px)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'rgba(34,197,94,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <svg style={{ width: '14px', height: '14px', color: '#4ade80' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <div>
                      <p style={{ fontSize: '10px', color: '#6b7280', lineHeight: 1 }}>Status</p>
                      <p style={{ fontSize: '12px', fontWeight: 600, color: '#4ade80', lineHeight: 1.3, marginTop: '2px' }}>Available</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a href="#about" style={{ position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', color: '#6b7280', textDecoration: 'none' }}>
        <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 500 }}>Scroll Down</span>
        <HiArrowDown size={14} className="anim-scroll" />
      </a>
    </section>
  )
}