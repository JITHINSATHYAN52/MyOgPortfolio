import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiAcademicCap, HiCalendar } from 'react-icons/hi'

const items = [
  { degree: 'ME(A)RN Stack Web Development', place: 'Luminar Technolab', period: '2025 — 2026', detail: 'Business Statistics And Data Analysis, Quantitative Technique, Computer Application in Economics, Research Methodology.', ongoing: true },
  { degree: 'Bachelor of Arts in Economics', place: 'University of Kerala', period: '2025', detail: 'Graduated with a strong foundation in economic theory, statistics, and analytical thinking.', ongoing: false },
]

export default function Education() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Education</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>My <span style={{ color: '#f97316' }}>Education</span></h2>
        </motion.div>

        <div style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {items.map((item, i) => (
            <motion.div key={item.degree} initial={{ opacity: 0, y: 20 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: 0.15 + i * 0.12 }}
              style={{ padding: '24px', borderRadius: '16px', background: 'rgba(22,22,31,0.7)', border: '1px solid rgba(255,255,255,0.07)', transition: 'border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '8px' }}>
                <div style={{ width: '40px', height: '40px', minWidth: '40px', borderRadius: '12px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '2px' }}>
                  <HiAcademicCap color="#f97316" size={18} />
                </div>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f0f0f0', fontFamily: "'Space Grotesk', sans-serif" }}>{item.degree}</h3>
                    {item.ongoing && <span style={{ padding: '2px 8px', borderRadius: '999px', background: 'rgba(34,197,94,0.1)', color: '#4ade80', fontSize: '10px', fontWeight: 500, border: '1px solid rgba(34,197,94,0.2)' }}>Ongoing</span>}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
                    <span style={{ color: '#f97316', fontSize: '14px', fontWeight: 500 }}>{item.place}</span>
                    <span style={{ color: '#6b7280', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}><HiCalendar size={12} />{item.period}</span>
                  </div>
                </div>
              </div>
              <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: 1.7, marginLeft: '52px' }}>{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}