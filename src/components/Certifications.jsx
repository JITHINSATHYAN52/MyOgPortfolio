import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiBadgeCheck } from 'react-icons/hi'

const certs = [
  { title: 'Complete JavaScript Course', issuer: 'Udemy', year: '2025', status: 'Ongoing', color: '#F7DF1E' },
  { title: 'ME(A)RN Stack Web Development Expert', issuer: 'Luminar Technolab', year: '2025', status: 'Completed', color: '#f97316' },
  { title: 'BA Economics Graduate', issuer: 'University of Kerala', year: '2025', status: 'Completed', color: '#06b6d4' },
]

export default function Certifications() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Certifications</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>Certifications & <span style={{ color: '#f97316' }}>Licenses</span></h2>
        </motion.div>

        <div style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {certs.map((c, i) => (
            <motion.div key={c.title} initial={{ opacity: 0, x: -20 }} animate={v ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.4, delay: 0.1 + i * 0.1 }}
              style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', borderRadius: '12px', background: 'rgba(22,22,31,0.7)', border: '1px solid rgba(255,255,255,0.07)', transition: 'border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
            >
              <div style={{ width: '44px', height: '44px', minWidth: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: c.color + '12' }}>
                <HiBadgeCheck size={20} color={c.color} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#f0f0f0', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontFamily: "'Space Grotesk', sans-serif" }}>{c.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '12px', marginTop: '2px' }}>{c.issuer}</p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ color: '#6b7280', fontSize: '12px' }}>{c.year}</p>
                <span style={{ display: 'inline-block', marginTop: '2px', padding: '2px 8px', borderRadius: '999px', fontSize: '10px', fontWeight: 500, border: c.status === 'Completed' ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(234,179,8,0.2)', background: c.status === 'Completed' ? 'rgba(34,197,94,0.1)' : 'rgba(234,179,8,0.1)', color: c.status === 'Completed' ? '#4ade80' : '#facc15' }}>{c.status}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}