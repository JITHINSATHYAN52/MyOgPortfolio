import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { HiCode, HiLightningBolt, HiUserGroup } from "react-icons/hi";

const cards = [
  { icon: HiCode, title: "Clean Code", desc: "Writing maintainable and well-structured code following modern development practices." },
  { icon: HiLightningBolt, title: "Fast Learner", desc: "Quickly adapting to new technologies and continuously improving skills." },
  { icon: HiUserGroup, title: "Team Player", desc: "Collaborating effectively with teams to create impactful digital experiences." },
];

export default function About() {
  const ref = useRef(null);
  const v = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" style={{ position: "relative", paddingTop: "120px", paddingBottom: "120px", borderTop: "1px solid rgba(255,255,255,0.06)", overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "-150px", left: "-150px", width: "450px", height: "450px", borderRadius: "50%", background: "rgba(249,115,22,0.04)", filter: "blur(100px)", pointerEvents: "none" }} />

      <div ref={ref} style={{ position: "relative", zIndex: 10, maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        <motion.div initial={{ opacity: 0, y: 25 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} style={{ textAlign: "center", marginBottom: "64px" }}>
          <span style={{ display: "inline-block", padding: "6px 16px", borderRadius: "999px", background: "rgba(249,115,22,0.1)", border: "1px solid rgba(249,115,22,0.2)", color: "#fb923c", fontSize: "13px", fontWeight: 500, marginBottom: "16px" }}>About Me</span>
          <h2 style={{ fontSize: "clamp(30px, 5vw, 48px)", fontWeight: 700, color: "#f0f0f0", lineHeight: 1.2, fontFamily: "'Space Grotesk', sans-serif" }}>Know Who <span style={{ color: "#f97316" }}>I Am</span></h2>
        </motion.div>

        <div className="about-grid">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={v ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.15 }} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <p style={{ color: "#d1d5db", fontSize: "15px", lineHeight: 1.85, margin: 0 }}>I'm a passionate developer with strong knowledge in <span style={{ color: "#f97316", fontWeight: 500 }}>HTML, CSS, JavaScript, and React.js</span>. I enjoy building modern, responsive, and user-friendly websites.</p>
            <p style={{ color: "#9ca3af", fontSize: "15px", lineHeight: 1.85, margin: 0 }}>I work with modern technologies like Tailwind CSS, Bootstrap, Material UI, Git, and currently learning the MERN Stack to become a full-stack developer.</p>
            <p style={{ color: "#9ca3af", fontSize: "15px", lineHeight: 1.85, margin: 0 }}>I love solving problems, writing clean code, and turning ideas into real-world digital experiences.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={v ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.5, delay: 0.25 }} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {cards.map((card, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 18 }} animate={v ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.4, delay: 0.35 + i * 0.12 }}
                style={{ display: "flex", alignItems: "flex-start", gap: "16px", padding: "24px", borderRadius: "16px", background: "rgba(22,22,31,0.7)", border: "1px solid rgba(255,255,255,0.07)", transition: "border-color 0.3s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(249,115,22,0.3)" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)" }}
              >
                <div style={{ width: "44px", height: "44px", minWidth: "44px", borderRadius: "12px", background: "rgba(249,115,22,0.1)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <card.icon size={20} color="#f97316" />
                </div>
                <div style={{ paddingTop: "2px" }}>
                  <h3 style={{ color: "#f0f0f0", fontSize: "15px", fontWeight: 600, marginBottom: "6px", fontFamily: "'Space Grotesk', sans-serif" }}>{card.title}</h3>
                  <p style={{ color: "#9ca3af", fontSize: "14px", lineHeight: 1.7, margin: 0 }}>{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}