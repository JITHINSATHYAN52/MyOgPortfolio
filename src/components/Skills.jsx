import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const categories = [
  { name: 'Frontend', skills: [{ name: 'HTML5', level: 90 }, { name: 'CSS3', level: 85 }, { name: 'JavaScript (ES6+)', level: 80 }, { name: 'React.js', level: 85 }] },
  { name: 'Styling & UI', skills: [{ name: 'Tailwind CSS', level: 85 }, { name: 'Bootstrap', level: 80 }, { name: 'Material UI', level: 75 }] },
  { name: 'Backend & Tools', skills: [{ name: 'Node.js', level: 65 }, { name: 'Express.js', level: 60 }, { name: 'MongoDB', level: 65 }, { name: 'Git & GitHub', level: 80 }] },
  { name: 'Analytical', skills: [{ name: 'Data & Analytical Skills', level: 75 }] },
]

const techs = [
  { name: 'HTML5', c: '#E34F26' }, { name: 'CSS3', c: '#1572B6' }, { name: 'JavaScript', c: '#F7DF1E' },
  { name: 'React.js', c: '#61DAFB' }, { name: 'Tailwind', c: '#06B6D4' }, { name: 'Bootstrap', c: '#7952B3' },
  { name: 'Node.js', c: '#339933' }, { name: 'MongoDB', c: '#47A248' }, { name: 'Git', c: '#F05032' },
  { name: 'Material UI', c: '#007FFF' }, { name: 'Express.js', c: '#999' },
]

export default function Skills() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })
  const [hovered, setHovered] = useState(null)

  return (
    <section id="skills" style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Skills</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>My <span style={{ color: '#f97316' }}>Skills</span></h2>
        </motion.div>

        {/* Pills */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '8px', marginBottom: '56px' }}>
          {techs.map(t => (
            <span key={t.name} onMouseEnter={() => setHovered(t.name)} onMouseLeave={() => setHovered(null)} style={{
              padding: '6px 14px', borderRadius: '8px', fontSize: '12px', fontWeight: 500, cursor: 'default', transition: 'all 0.2s',
              border: hovered === t.name ? t.c + '60' : 'rgba(255,255,255,0.07)',
              background: hovered === t.name ? t.c + '12' : 'transparent',
              color: hovered === t.name ? t.c : '#9ca3af',
            }}>{t.name}</span>
          ))}
        </motion.div>

        {/* Bars */}
        <div className="skills-grid" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {categories.map((cat, ci) => (
            <motion.div key={cat.name} initial={{ opacity: 0, y: 20 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.45, delay: 0.15 + ci * 0.08 }}
              style={{ padding: '20px', borderRadius: '16px', background: 'rgba(22,22,31,0.45)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#f0f0f0', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', fontFamily: "'Space Grotesk', sans-serif" }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#f97316' }} />
                {cat.name}
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {cat.skills.map((s, si) => (
                  <div key={s.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                      <span style={{ color: '#9ca3af', fontSize: '12px', fontWeight: 500 }}>{s.name}</span>
                      <span style={{ color: '#f97316', fontSize: '12px', fontWeight: 700 }}>{s.level}%</span>
                    </div>
                    <div style={{ height: '6px', borderRadius: '999px', background: 'rgba(255,255,255,0.07)', overflow: 'hidden' }}>
                      {v && <div className="skill-bar-fill" style={{ height: '100%', borderRadius: '999px', background: 'linear-gradient(to right, #f97316, #fb923c)', '--w': s.level + '%', animationDelay: (0.2 + si * 0.08 + ci * 0.15) + 's' }} />}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}