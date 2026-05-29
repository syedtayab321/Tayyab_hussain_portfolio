'use client'

import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import { Download, ArrowRight, Monitor, Layers, TrendingUp, Clock } from 'lucide-react'
import Link from 'next/link'

const stackItems = [
  'Python', 'TypeScript', 'React', 'Next.js',
  'Node.js', 'AWS', 'Docker', 'Kubernetes', 'LLM APIs', 'CI/CD',
]

const stats = [
  {
    icon: <Monitor size={20} strokeWidth={1.8} />,
    value: '4+ yrs',
    label: 'Professional experience',
    badge: 'Senior',
    iconClass: 'icon-blue',
    badgeClass: 'badge-blue',
  },
  {
    icon: <Layers size={20} strokeWidth={1.8} />,
    value: 'Full-Stack',
    label: 'Front-end to infra',
    badge: 'End-to-end',
    iconClass: 'icon-violet',
    badgeClass: 'badge-violet',
  },
  {
    icon: <TrendingUp size={20} strokeWidth={1.8} />,
    value: 'Cloud + AI',
    label: 'AWS · GCP · LLM systems',
    badge: 'Deployed',
    iconClass: 'icon-emerald',
    badgeClass: 'badge-emerald',
  },
  {
    icon: <Clock size={20} strokeWidth={1.8} />,
    value: 'DevOps',
    label: 'CI/CD · Docker · K8s',
    badge: 'Automated',
    iconClass: 'icon-amber',
    badgeClass: 'badge-amber',
  },
]

export default function Hero() {
  const handleDownloadResume = () => {
    const resumeUrl = process.env.NEXT_PUBLIC_RESUME_URL
    if (resumeUrl) window.open(resumeUrl, '_blank')
  }

  return (
    <>
      <style>{`
        .hero-section {
          min-height: 100vh;
          display: flex;
          align-items: center;
          position: relative;
          padding: 80px 48px 48px;
          overflow: hidden;
          background: linear-gradient(135deg, #f8fafc 0%, #ffffff 100%);
          color: #1e293b;
          font-family: 'DM Sans', sans-serif;
        }

        .bg-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
          mask-image: radial-gradient(ellipse 80% 80% at 50% 0%, black 40%, transparent 100%);
          pointer-events: none;
        }

        .bg-accent {
          position: absolute;
          width: 700px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(59,130,246,0.05) 0%, rgba(147,51,234,0.03) 40%, transparent 70%);
          right: -100px;
          top: 50%;
          transform: translateY(-50%);
          pointer-events: none;
        }

        .hero-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 420px;
          gap: 64px;
          align-items: center;
        }

        .status-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: 'DM Mono', monospace;
          font-size: 12px;
          color: #3b82f6;
          background: rgba(59,130,246,0.1);
          border: 1px solid rgba(59,130,246,0.2);
          border-radius: 4px;
          padding: 6px 12px;
          width: fit-content;
          margin-bottom: 28px;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #3b82f6;
          animation: blink 1.4s ease-in-out infinite;
        }

        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.2; }
        }

        .hero-name {
          font-family: 'Syne', sans-serif;
          font-size: clamp(36px, 4vw, 58px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -0.03em;
          color: #0f172a;
          margin-bottom: 20px;
        }

        .hero-name-gradient {
          background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #a855f7 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-role {
          font-size: 16px;
          font-weight: 400;
          color: #475569;
          margin-bottom: 10px;
          letter-spacing: 0.01em;
        }

        .hero-tagline {
          font-family: 'DM Mono', monospace;
          font-size: 13px;
          color: #64748b;
          margin-bottom: 40px;
        }

        .hero-tagline span { color: #3b82f6; }

        .divider {
          width: 48px;
          height: 2px;
          background: linear-gradient(90deg, #3b82f6, transparent);
          margin-bottom: 40px;
        }

        .stack-row {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 40px;
        }

        .stack-chip {
          font-family: 'DM Mono', monospace;
          font-size: 11px;
          color: #475569;
          background: rgba(0,0,0,0.03);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 3px;
          padding: 4px 10px;
          transition: border-color 0.2s, color 0.2s;
          cursor: default;
        }

        .stack-chip:hover {
          border-color: rgba(59,130,246,0.3);
          color: #3b82f6;
        }

        .cta-row {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 40px;
          flex-wrap: wrap;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          color: #fff;
          font-size: 14px;
          font-weight: 500;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: opacity 0.2s, transform 0.15s;
        }

        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-outline {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          background: transparent;
          color: #1e293b;
          font-size: 14px;
          font-weight: 400;
          border: 1px solid rgba(0,0,0,0.14);
          border-radius: 6px;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
          text-decoration: none;
        }

        .btn-outline:hover {
          border-color: rgba(59,130,246,0.5);
          background: rgba(59,130,246,0.04);
        }

        .social-row {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .social-link {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #64748b;
          text-decoration: none;
          transition: color 0.2s;
        }

        .social-link:hover { color: #3b82f6; }

        .social-sep {
          width: 1px;
          height: 16px;
          background: rgba(0,0,0,0.1);
        }

        .stats-col {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .stat-card {
          background: rgba(255,255,255,0.9);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 8px;
          padding: 20px 24px;
          display: flex;
          align-items: center;
          gap: 16px;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }

        .stat-card:hover {
          border-color: rgba(59,130,246,0.3);
          box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1);
        }

        .stat-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .icon-blue  { background: rgba(59,130,246,0.1); color: #3b82f6; }
        .icon-violet { background: rgba(139,92,246,0.1); color: #8b5cf6; }
        .icon-emerald { background: rgba(16,185,129,0.1); color: #10b981; }
        .icon-amber { background: rgba(245,158,11,0.1); color: #f59e0b; }

        .stat-value {
          font-family: 'Syne', sans-serif;
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          line-height: 1;
          margin-bottom: 4px;
        }

        .stat-label {
          font-size: 12px;
          color: #64748b;
          letter-spacing: 0.02em;
        }

        .stat-badge {
          font-family: 'DM Mono', monospace;
          font-size: 10px;
          padding: 3px 8px;
          border-radius: 3px;
          flex-shrink: 0;
          margin-left: auto;
        }

        .badge-blue   { color: #3b82f6; background: rgba(59,130,246,0.08); border: 1px solid rgba(59,130,246,0.15); }
        .badge-violet { color: #8b5cf6; background: rgba(139,92,246,0.08); border: 1px solid rgba(139,92,246,0.15); }
        .badge-emerald { color: #10b981; background: rgba(16,185,129,0.08); border: 1px solid rgba(16,185,129,0.15); }
        .badge-amber  { color: #f59e0b; background: rgba(245,158,11,0.08); border: 1px solid rgba(245,158,11,0.15); }

        .availability-bar {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px 20px;
          background: rgba(16,185,129,0.05);
          border: 1px solid rgba(16,185,129,0.15);
          border-radius: 8px;
          font-size: 13px;
          color: #475569;
        }

        .avail-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
          animation: ping 1.5s ease-in-out infinite;
          flex-shrink: 0;
        }

        @keyframes ping {
          0%, 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0.5); }
          50% { box-shadow: 0 0 0 5px rgba(16,185,129,0); }
        }

        @media (max-width: 900px) {
          .hero-inner { grid-template-columns: 1fr; }
          .hero-section { padding: 80px 24px 48px; }
        }
      `}</style>

      <section id="home" className="hero-section">
        <div className="bg-grid" />
        <div className="bg-accent" />

        <div className="hero-inner">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0, ease: "easeOut" }}
              className="status-tag"
            >
              <span className="status-dot" />
              <span>Open to opportunities</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
              className="hero-name"
            >
              Tayyab Hussain<br />
              <span className="hero-name-gradient">Shah</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
              className="hero-role"
            >
              Software Engineer — Full-Stack · Cloud · DevOps · AI/LLM Systems
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
              className="hero-tagline"
            >
              <span>$ </span>4+ years of engineering scalable systems
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
              className="divider"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
              className="stack-row"
            >
              {stackItems.map((s) => (
                <span key={s} className="stack-chip">{s}</span>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
              className="cta-row"
            >
              <button onClick={handleDownloadResume} className="btn-primary">
                <Download size={16} /> Download Resume
              </button>
              <Link href="#contact" className="btn-outline">
                Let's Talk <ArrowRight size={14} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45, ease: "easeOut" }}
              className="social-row"
            >
              <a href="https://github.com/syedtayab321" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaGithub size={17} /> GitHub
              </a>
              <div className="social-sep" />
              <a href="https://linkedin.com/in/tayyab-hussain-shah-485a0222b" target="_blank" rel="noopener noreferrer" className="social-link">
                <FaLinkedin size={17} /> LinkedIn
              </a>
              <div className="social-sep" />
              <a href="mailto:tayabsajid5@gmail.com" className="social-link">
                <FaEnvelope size={17} /> Email
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="stats-col"
          >
            {stats.map((s) => (
              <div key={s.value} className="stat-card">
                <div className={`stat-icon ${s.iconClass}`}>{s.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="stat-value">{s.value}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
                <span className={`stat-badge ${s.badgeClass}`}>{s.badge}</span>
              </div>
            ))}

            <div className="availability-bar">
              <div className="avail-dot" />
              <span>Available for full-time roles &amp; contract work</span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  )
}