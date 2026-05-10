import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { HiOutlinePhone, HiOutlineMail, HiOutlineLocationMarker, HiOutlineArrowRight } from 'react-icons/hi'
import { FaLinkedinIn, FaGithub } from 'react-icons/fa'

// ===== PASTE YOUR THREE KEYS HERE =====
const SERVICE_ID = 'service_s9o07i6'    // Replace with your Service ID
const TEMPLATE_ID = 'template_1l15g7z'  // Replace with your Template ID
const PUBLIC_KEY = 'DOcSpc_2u8ppQA8-D'       // Replace with your Public Key
// ======================================

const info = [
  { icon: HiOutlinePhone, label: 'Phone', value: '+91 7994704237', href: 'tel:+7994704237' },
  { icon: HiOutlineMail, label: 'Email', value: 'jithinsathyan8@gmail.com', href: 'mailto:jithinsathyan8@gmail.com' },
  { icon: HiOutlineLocationMarker, label: 'Location', value: 'Kerala, India', href: null },
]

const inputStyle = { width: '100%', padding: '10px 14px', borderRadius: '8px', background: '#0a0a0f', border: '1px solid rgba(255,255,255,0.07)', color: '#f0f0f0', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s', fontFamily: 'inherit' }
const labelStyle = { display: 'block', color: '#9ca3af', fontSize: '12px', fontWeight: 500, marginBottom: '6px' }

export default function Contact() {
  const ref = useRef(null)
  const v = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      }, PUBLIC_KEY)

      setStatus('sent')
      setForm({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setStatus('idle'), 4000)
    } catch (err) {
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const btnText = {
    idle: <>Send Message <HiOutlineArrowRight /></>,
    sending: <>Sending...</>,
    sent: <>Message Sent! ✓</>,
    error: <>Failed to send ✗</>,
  }

  const btnColor = {
    idle: '#f97316',
    sending: '#f97316',
    sent: '#16a34a',
    error: '#dc2626',
  }

  return (
    <section id="contact" style={{ paddingTop: '120px', paddingBottom: '120px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div ref={ref} style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <span style={{ display: 'inline-block', padding: '6px 16px', borderRadius: '999px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.2)', color: '#fb923c', fontSize: '13px', fontWeight: 500, marginBottom: '16px' }}>Contact</span>
          <h2 style={{ fontSize: 'clamp(30px, 5vw, 48px)', fontWeight: 700, color: '#f0f0f0', lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>Get In <span style={{ color: '#f97316' }}>Touch</span></h2>
          <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '12px', maxWidth: '420px', marginLeft: 'auto', marginRight: 'auto', lineHeight: 1.6 }}>Have a project in mind or want to collaborate? I'd love to hear from you.</p>
        </motion.div>

        <div className="contact-layout" style={{ maxWidth: '800px', margin: '0 auto' }}>
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={v ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {info.map(item => {
              const Tag = item.href ? 'a' : 'div'
              return (
                <Tag key={item.label} {...(item.href ? { href: item.href } : {})} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px', borderRadius: '12px', transition: 'background 0.2s', textDecoration: 'none', cursor: item.href ? 'pointer' : 'default' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(22,22,31,0.7)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
                >
                  <div style={{ width: '36px', height: '36px', minWidth: '36px', borderRadius: '10px', background: 'rgba(249,115,22,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <item.icon color="#f97316" size={16} />
                  </div>
                  <div>
                    <p style={{ color: '#6b7280', fontSize: '12px', marginBottom: '2px' }}>{item.label}</p>
                    <p style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: 500 }}>{item.value}</p>
                  </div>
                </Tag>
              )
            })}
            <div style={{ paddingTop: '12px' }}>
              <p style={{ color: '#6b7280', fontSize: '12px', marginBottom: '8px' }}>Follow me</p>
              <div style={{ display: 'flex', gap: '8px' }}>
                {[
                  { icon: <FaLinkedinIn size={14} />, href: 'https://www.linkedin.com/in/jithin-sathyan' },
                  { icon: <FaGithub size={14} />, href: 'https://github.com/JITHINSATHYAN52' },
                ].map(s => (
                  <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer" style={{ width: '36px', height: '36px', borderRadius: '10px', background: '#16161f', border: '1px solid rgba(255,255,255,0.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9ca3af', textDecoration: 'none', transition: 'all 0.2s' }}>
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={v ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }}>
            <form onSubmit={submit} style={{ padding: '24px', borderRadius: '16px', background: 'rgba(22,22,31,0.7)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="contact-form-grid" style={{ marginBottom: '16px' }}>
                <div>
                  <label style={labelStyle}>Your Name</label>
                  <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required placeholder="John Doe" style={inputStyle} onFocus={e => { e.target.style.borderColor = 'rgba(249,115,22,0.5)' }} onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)' }} />
                </div>
                <div>
                  <label style={labelStyle}>Your Email</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required placeholder="john@example.com" style={inputStyle} onFocus={e => { e.target.style.borderColor = 'rgba(249,115,22,0.5)' }} onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)' }} />
                </div>
              </div>
              <div style={{ marginBottom: '16px' }}>
                <label style={labelStyle}>Subject</label>
                <input type="text" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required placeholder="Project Inquiry" style={inputStyle} onFocus={e => { e.target.style.borderColor = 'rgba(249,115,22,0.5)' }} onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={labelStyle}>Message</label>
                <textarea value={form.message} onChange={e => setForm({...form, message: e.target.value})} required rows={4} placeholder="Tell me about your project..." style={{ ...inputStyle, resize: 'none' }} onFocus={e => { e.target.style.borderColor = 'rgba(249,115,22,0.5)' }} onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.07)' }} />
              </div>

              {/* Status message */}
              {status === 'sent' && (
                <p style={{ color: '#4ade80', fontSize: '13px', marginBottom: '12px', textAlign: 'center' }}>
                  ✓ Email sent successfully! I'll get back to you soon.
                </p>
              )}
              {status === 'error' && (
                <p style={{ color: '#f87171', fontSize: '13px', marginBottom: '12px', textAlign: 'center' }}>
                  ✗ Something went wrong. Please try again or email me directly.
                </p>
              )}

              <button type="submit" disabled={status === 'sending'} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '12px', background: btnColor[status], color: '#fff', borderRadius: '8px', fontSize: '14px', fontWeight: 600, border: 'none', cursor: status === 'sending' ? 'wait' : 'pointer', transition: 'background 0.2s', fontFamily: 'inherit', opacity: status === 'sending' ? 0.7 : 1 }}>
                {btnText[status]}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}