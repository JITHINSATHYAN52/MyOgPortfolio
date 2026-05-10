import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiCode } from 'react-icons/hi'

const projects = [
  { title: 'Resume Builder Web App', status: 'Completed', tech: ['React.js', 'Material UI', 'React Hooks'], desc: 'A multi-step form Resume Builder featuring live resume preview and download functionality with a user-friendly Material UI interface.', tags: ['Multi-step Form', 'Live Preview', 'Download PDF', 'Secure Storage'], color: '#f97316' },
  { title: 'Mobile Repair Service Booking System', status: 'In Progress', tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'], desc: 'A MERN stack application enabling users to book on-site mobile repair services with authentication, service listings, and technician assignment.', tags: ['User Auth', 'Service Listings', 'Technician Assignment', 'Responsive UI'], color: '#06b6d4' },
]

export default function Projects() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Projects</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>Featured <span style={{ color: '#f97316' }}>Projects</span></h2>
        </motion.div>

        <div className="projects-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {projects.map((p, i) => (
            <motion.div key={p.title} initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
              style={{ borderRadius: '16px', background: 'rgba(22,22,31,0.7)', border: '1px solid rgba(255,255,255,0.07)', overflow: 'hidden', transition: 'border-color 0.3s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(249,115,22,0.25)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)' }}
            >
              <div style={{ height: '4px', background: `linear-gradient(to right, ${p.color}, ${p.color}40)` }} />
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: p.color + '12' }}>
                    <HiCode size={18} color={p.color} />
                  </div>
                  <span style={{ padding: '2px 10px', borderRadius: '999px', fontSize: '10px', fontWeight: 500, border: p.status === 'Completed' ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(234,179,8,0.2)', background: p.status === 'Completed' ? 'rgba(34,197,94,0.1)' : 'rgba(234,179,8,0.1)', color: p.status === 'Completed' ? '#4ade80' : '#facc15' }}>
                    {p.status === 'Completed' ? '✓ Completed' : '⟳ In Progress'}
                  </span>
                </div>
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f0f0f0', marginBottom: '8px', fontFamily: "'Space Grotesk', sans-serif" }}>{p.title}</h3>
                <p style={{ color: '#9ca3af', fontSize: '14px', lineHeight: 1.7, marginBottom: '16px' }}>{p.desc}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                  {p.tags.map(t => <span key={t} style={{ padding: '2px 8px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', color: '#6b7280', fontSize: '11px', fontWeight: 500 }}>{t}</span>)}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  {p.tech.map(t => <span key={t} style={{ fontSize: '11px', fontWeight: 500, color: p.color + 'bb' }}>#{t}</span>)}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}