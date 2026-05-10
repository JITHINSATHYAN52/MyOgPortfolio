import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { HiBriefcase, HiCalendar, HiLocationMarker } from 'react-icons/hi'

const points = [
  'Gained hands-on experience in front-end web development using HTML, CSS, JavaScript, React.js, Tailwind and Bootstrap.',
  'Built and deployed responsive, user-friendly web interfaces following modern UI/UX design principles.',
  'Worked with Material UI and React Hooks to create dynamic and reusable components.',
  'Collaborated on real-time projects integrating RESTful APIs and managing state effectively.',
  'Utilized Git and GitHub for version control and team collaboration.',
  'Continuously learning advanced technologies including MERN Stack development.',
]

export default function Experience() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experience" style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Experience</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>Where I've <span style={{ color: '#f97316' }}>Worked</span></h2>
        </motion.div>

        <div style={{ maxWidth: '640px', margin: '0 auto' }}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }} style={{ position: 'relative', paddingLeft: '40px' }}>
            {/* Line */}
            <div style={{ position: 'absolute', left: '11px', top: '8px', bottom: '8px', width: '1px', background: 'linear-gradient(to bottom, #f97316, rgba(249,115,22,0.08))' }} />
            {/* Dot */}
            <div style={{ position: 'absolute', left: 0, top: '4px', width: '23px', height: '23px', borderRadius: '50%', background: '#0a0a0f', border: '2px solid #f97316', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f97316' }} />
            </div>

            <div style={{ padding: '24px', borderRadius: '16px', background: 'rgba(22,22,31,0.7)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="exp-header-row" style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: '#f0f0f0', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Space Grotesk', sans-serif" }}>
                    <HiBriefcase color="#f97316" size={18} style={{ flexShrink: 0 }} />
                    Full Stack Developer (Intern)
                  </h3>
                  <p style={{ color: '#f97316', fontSize: '14px', fontWeight: 500, marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <HiLocationMarker size={14} style={{ opacity: 0.7 }} />
                    Luminar Technolab, Trivandrum
                  </p>
                </div>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '6px', background: 'rgba(249,115,22,0.1)', color: '#f97316', fontSize: '12px', fontWeight: 500, width: 'fit-content' }}>
                  <HiCalendar size={13} /> Jun 2025 — Jun 2025
                </span>
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', padding: 0, margin: 0 }}>
                {points.map((p, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -12 }} animate={v ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.3, delay: 0.3 + i * 0.07 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: '#9ca3af', fontSize: '14px', lineHeight: 1.7 }}>
                    <span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#f97316', marginTop: '8px', flexShrink: 0 }} />
                    {p}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}