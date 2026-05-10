import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiSparkles, HiRefresh, HiChat, HiClock, HiShieldCheck, HiCheck } from 'react-icons/hi'

const reasons = [
  { icon: HiSparkles, title: 'Clean & Modern Code', desc: 'Maintainable, well-structured code following best practices.' },
  { icon: HiRefresh, title: 'Fast Learner', desc: 'Quickly adapt to new technologies and frameworks.' },
  { icon: HiChat, title: 'Great Communicator', desc: 'Clear communication to ensure project alignment.' },
  { icon: HiClock, title: 'Time Conscious', desc: 'Deliver quality work within agreed timeframes.' },
  { icon: HiShieldCheck, title: 'Detail Oriented', desc: 'Pixel-perfect and responsive design implementation.' },
  { icon: HiCheck, title: 'Problem Solver', desc: 'Analytical thinking to find efficient solutions.' },
]

export default function WhyHireMe() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Why Me</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>Why Hire Me For Your <span style={{ color: '#f97316' }}>Next Project?</span></h2>
          <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '12px', maxWidth: '480px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>Technical skills, creativity, and dedication that makes me a valuable addition to any team.</p>
        </motion.div>

        <div className="why-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {reasons.map((r, i) => (
            <motion.div key={r.title} initial={{ opacity: 0, y: 20 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 + i * 0.08 }}
              style={{ padding: '20px', borderRadius: '16px', background: 'rgba(22,22,31,0.7)', border: '1px solid rgba(255,255,255,0.07)', transition: 'border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
            >
              <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '12px' }}>
                <r.icon size={18} color="#f97316" />
              </div>
              <h3 style={{ color: '#f0f0f0', fontWeight: 600, fontSize: '14px', marginBottom: '6px', fontFamily: "'Space Grotesk', sans-serif" }}>{r.title}</h3>
              <p style={{ color: '#9ca3af', fontSize: '13px', lineHeight: 1.65 }}>{r.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 15 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.6 }} style={{ textAlign: 'center', marginTop: '40px' }}>
          <a href="#contact" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '12px 24px', background: '#f97316', color: '#fff', borderRadius: '12px', fontSize: '14px', fontWeight: 600, textDecoration: 'none', transition: 'background 0.2s' }}>
            Let's Work Together
            <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </motion.div>
      </div>
    </section>
  )
}