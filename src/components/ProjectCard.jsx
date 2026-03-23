import { motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'

/**
 * ProjectCard — shows a single project with tech badges, status, and links.
 *
 * Props:
 *   project: {
 *     title:       string
 *     tagline:     string          // 1-sentence hook
 *     description: string          // 2-3 sentence body
 *     stack:       string[]        // tech badges
 *     status:      'shipped' | 'ongoing' | 'school'
 *     period:      string
 *     links?: {
 *       github?: string
 *       live?:   string
 *     }
 *     accent?: string              // tailwind color class, e.g. 'blue' | 'cyan' | 'emerald'
 *   }
 *   index: number                  // for stagger delay
 */

const statusMap = {
  shipped: { label: 'Shipped',  color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
  ongoing: { label: 'Ongoing',  color: 'bg-amber-500/10  text-amber-400  border-amber-500/20'  },
  school:  { label: 'Academic Project', color: 'bg-blue-500/10   text-blue-400   border-blue-500/20'   },
}

const accentBorder = {
  blue:    'hover:border-blue-500/40',
  cyan:    'hover:border-cyan-500/40',
  emerald: 'hover:border-emerald-500/40',
  amber:   'hover:border-amber-500/40',
}

const accentGlow = {
  blue:    'group-hover:bg-blue-500/5',
  cyan:    'group-hover:bg-cyan-500/5',
  emerald: 'group-hover:bg-emerald-500/5',
  amber:   'group-hover:bg-amber-500/5',
}

export default function ProjectCard({ project, index }) {
  const { title, tagline, description, stack, status, period, links, accent = 'blue' } = project
  const statusStyle = statusMap[status] || statusMap.shipped

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className={`
        group relative bg-bg-card border border-bg-border rounded-2xl p-6
        transition-all duration-300 overflow-hidden
        ${accentBorder[accent]}
      `}
    >
      {/* Hover glow overlay */}
      <div
        className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${accentGlow[accent]} rounded-2xl pointer-events-none`}
      />

      {/* Top row: status + period */}
      <div className="relative flex items-center justify-between mb-4">
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusStyle.color}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current" />
          {statusStyle.label}
        </span>
        <span className="text-xs font-mono text-ink-muted">{period}</span>
      </div>

      {/* Title + tagline */}
      <div className="relative mb-3">
        <h3 className="text-ink-primary font-semibold text-lg mb-1 group-hover:text-white transition-colors">
          {title}
        </h3>
        <p className="text-accent-blue-lt text-sm font-medium">{tagline}</p>
      </div>

      {/* Description */}
      <p className="relative text-ink-secondary text-sm leading-relaxed mb-5">
        {description}
      </p>

      {/* Tech stack badges */}
      <div className="relative flex flex-wrap gap-2 mb-5">
        {stack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-0.5 rounded-full text-xs font-mono border border-bg-border bg-bg-secondary text-ink-muted"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      {links && (
        <div className="relative flex items-center gap-4">
          {links.github && (
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex cursor-not-allowed items-center gap-1.5 text-xs text-ink-muted hover:text-ink-primary transition-colors"
            >
              <Github size={13} />
              Source Code
            </a>
          )}
          {links.live && (
            <a
              href={links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-accent-blue hover:text-accent-blue-lt transition-colors"
            >
              Live Demo
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}
