import { FaLinkedinIn, FaGithub, FaHeart } from 'react-icons/fa'
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi'

const quickLinks = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact']
const services = ['Frontend Development', 'React.js Applications', 'Responsive Web Design', 'UI/UX Implementation', 'REST API Integration']

const linkStyle = { color: '#9ca3af', fontSize: '13px', textDecoration: 'none', transition: 'color 0.2s' }
const headingStyle = { color: '#f0f0f0', fontWeight: 600, fontSize: '12px', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }
const itemStyle = { color: '#9ca3af', fontSize: '13px', lineHeight: 1.8 }

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '48px 24px' }}>
        <div className="footer-grid" style={{ marginBottom: '40px' }}>
          {/* Brand */}
          <div>
            <a href="#home" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', textDecoration: 'none' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#f97316', fontWeight: 700, fontSize: '14px', fontFamily: "'Space Grotesk', sans-serif" }}>J</span>
              </div>
              <span style={{ color: '#f0f0f0', fontWeight: 600, fontSize: '14px', fontFamily: "'Space Grotesk', sans-serif" }}>Jithin<span style={{ color: '#f97316' }}>.</span></span>
            </a>
            <p style={{ color: '#9ca3af', fontSize: '12px', lineHeight: 1.7, marginBottom: '16px', maxWidth: '200px' }}>Passionate software developer building clean, responsive web experiences.</p>
            <div style={{ display: 'flex', gap: '8px' }}>
              <a href="https://www.linkedin.com/in/jithin-sathyan" target="_blank" rel="noopener noreferrer" style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', textDecoration: 'none' }}><FaLinkedinIn size={12} /></a>
              <a href="https://github.com/JITHINSATHYAN52" target="_blank" rel="noopener noreferrer" style={{ width: '32px', height: '32px', borderRadius: '8px', background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', textDecoration: 'none' }}><FaGithub size={12} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={headingStyle}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {quickLinks.map(l => <li key={l}><a href={`#${l.toLowerCase()}`} style={linkStyle} onMouseEnter={e => { e.target.style.color = '#f97316' }} onMouseLeave={e => { e.target.style.color = '#9ca3af' }}>{l}</a></li>)}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={headingStyle}>What I Do</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {services.map(s => <li key={s} style={itemStyle}>{s}</li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={headingStyle}>Contact</h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><a href="tel:+7994704237" style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '8px' }} onMouseEnter={e => { e.currentTarget.style.color = '#f97316' }} onMouseLeave={e => { e.currentTarget.style.color = '#9ca3af' }}><HiOutlinePhone color="#f97316" size={13} style={{ flexShrink: 0 }} />+91 7994704237</a></li>
              <li><a href="mailto:jithinsathyan8@gmail.com" style={{ ...linkStyle, display: 'flex', alignItems: 'center', gap: '8px' }} onMouseEnter={e => { e.currentTarget.style.color = '#f97316' }} onMouseLeave={e => { e.currentTarget.style.color = '#9ca3af' }}><HiOutlineMail color="#f97316" size={13} style={{ flexShrink: 0 }} />jithinsathyan8@gmail.com</a></li>
              <li style={{ ...itemStyle, display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{ width: '12px', height: '12px', borderRadius: '4px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}><span style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#f97316' }} /></span>Kerala, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom" style={{ paddingTop: '24px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p style={{ color: '#6b7280', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px', margin: 0 }}>© {new Date().getFullYear()} Jithin Sathyan. Built with <FaHeart style={{ color: '#f97316', fontSize: '10px' }} /> using React</p>
          <p style={{ color: '#6b7280', fontSize: '11px', margin: 0 }}>Designed & Developed by Jithin Sathyan</p>
        </div>
      </div>
    </footer>
  )
}