import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react'

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 pt-24 pb-16 max-w-6xl mx-auto">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
        {/* Status badge */}
        <motion.div variants={item} className="mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-bg-border bg-bg-card text-xs text-ink-secondary font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for internship, part-time &amp; collaboration
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-display text-5xl md:text-7xl leading-tight mb-6"
        >
          <span className="text-gradient">Turning Ideas</span>
          <br />
          <span className="text-ink-primary">into Scalable</span>
          <br />
          <em className="text-gradient-blue not-italic">Digital Solutions</em>
        </motion.h1>

        {/* Subline */}
        <motion.p
          variants={item}
          className="text-ink-secondary text-lg leading-relaxed mb-4 max-w-xl"
        >
          Hi Guys, My name is <u>Fadhil</u> Anwar Ahsani &amp; 4th Software Engineering student at{' '}
          <span className="text-ink-primary"><a href="https://id.wikipedia.org/wiki/Universitas_Pendidikan_Indonesia" target="_blank">Universitas Pendidikan Indonesia</a></span>.
          I build efficient, user-centered web applications from concept, implementation to deployment.
        </motion.p>

        {/* Location */}
        <motion.div variants={item} className="flex items-center gap-1.5 text-ink-muted text-sm mb-10">
          <MapPin size={13} />
          Bandung, Jawa Barat
        </motion.div>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap gap-4 mb-12">
          <a
            href="#projects"
            className="group flex items-center gap-2 px-6 py-3 bg-accent-blue text-white rounded-full text-sm font-medium hover:bg-accent-blue-lt transition-colors duration-300"
          >
            View Projects
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a
            href="mailto:fadhilanwar42@gmail.com"
            className="flex items-center gap-2 px-6 py-3 border border-bg-border rounded-full text-sm text-ink-secondary hover:border-accent-blue hover:text-ink-primary transition-all duration-300"
          >
            Get in Touch
          </a>
        </motion.div>

        {/* Social links */}
        <motion.div variants={item} className="flex items-center gap-5">
          {[
            { icon: Github,   href: 'https://github.com/fadhilanwar',          label: 'GitHub' },
            { icon: Linkedin, href: 'https://linkedin.com/in/fadhilanwar/',    label: 'LinkedIn' },
            { icon: Mail,     href: 'mailto:fadhilanwar42@gmail.com',           label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-ink-muted hover:text-accent-blue-lt transition-colors duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
          <span className="ml-2 text-xs text-ink-muted font-mono">fadhilanwar</span>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-ink-muted font-mono">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-accent-blue to-transparent"
        />
      </motion.div>
    </section>
  )
}
