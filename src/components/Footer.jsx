import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-bg-border py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-bg-card border border-bg-border rounded-2xl p-8 md:p-12 mb-12 text-center relative overflow-hidden"
        >
          {/* Glow behind text */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 100%, rgba(59,130,246,0.1) 0%, transparent 60%)',
            }}
          />
          <p className="font-mono text-xs text-accent-blue mb-4 tracking-widest uppercase">
            Mari Kita Bangun Project Kita, Bersama-sama!
          </p>
          <h2 className="font-display text-3xl md:text-5xl text-ink-primary mb-4">
            Kalau Punya project atau<br />
            <em className="not-italic text-gradient-blue">kesempatan menarik...</em>
          </h2>
          <p className="text-ink-secondary mb-8 max-w-md mx-auto">
            Saya sedang membuka diri untuk peluang magang, freelance, atau kolaborasi
            open-source yang menantang.
          </p>
          <a
            href="mailto:fadhilanwar42@gmail.com"
            className="inline-flex items-center gap-2 px-7 py-3 bg-accent-blue text-white rounded-full text-sm font-medium hover:bg-accent-blue-lt transition-colors"
          >
            fadhilanwar42@gmail.com
            <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-ink-muted">
            © {new Date().getFullYear()} Fadhil Anwar Ahsani. Aku bikin ini pake React + Tailwind CSS.
          </p>
          <div className="flex items-center gap-5">
            {[
              { icon: Github,   href: 'https://github.com/fadhilanwar',       label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/fadhilanwar/', label: 'LinkedIn' },
              { icon: Mail,     href: 'mailto:fadhilanwar42@gmail.com',        label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-ink-muted hover:text-accent-blue-lt transition-colors"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
