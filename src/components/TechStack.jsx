import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const categories = [
  {
    label: 'Backend',
    items: [
      { name: 'PHP',       level: 80 },
      { name: 'Laravel',   level: 85 },
      { name: 'Node.js',   level: 50 },
      { name: 'MySQL',     level: 85 },
    ],
  },
  {
    label: 'Frontend',
    items: [
      { name: 'HTML5 / CSS3',   level: 92 },
      { name: 'JavaScript',     level: 75 },
      { name: 'Tailwind CSS',   level: 75 },
      { name: 'Bootstrap',      level: 80 },
    ],
  },
  {
    label: 'Tooling & Workflow',
    items: [
      { name: 'Git & GitHub',   level: 80 },
      { name: 'VS Code',        level: 90 },
      { name: 'React.js',       level: 70 },
      { name: 'REST API',       level: 55 },
    ],
  },
]

function SkillBar({ name, level, delay }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-ink-secondary">{name}</span>
        <span className="text-xs font-mono text-ink-muted">{level}%</span>
      </div>
      <div className="h-1 bg-bg-border rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-gradient-to-r from-accent-blue to-accent-cyan rounded-full"
        />
      </div>
    </div>
  )
}

export default function TechStack() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="tech" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-accent-blue mb-3 tracking-widest uppercase">
          Tech Stack
        </p>
        <h2 className="font-display text-4xl text-ink-primary">
          Tools I Used to Code
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {categories.map((cat, ci) => (
          <motion.div
            key={cat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: ci * 0.1 }}
            className="bg-bg-card border border-bg-border rounded-2xl p-6"
          >
            <h3 className="text-xs font-mono text-accent-cyan uppercase tracking-widest mb-5">
              {cat.label}
            </h3>
            {cat.items.map((item, ii) => (
              <SkillBar
                key={item.name}
                name={item.name}
                level={item.level}
                delay={ci * 0.1 + ii * 0.08}
              />
            ))}
          </motion.div>
        ))}
      </div>

      {/* Badge cloud */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-10 p-6 bg-bg-card border border-bg-border rounded-2xl"
      >
        <p className="text-xs font-mono text-ink-muted mb-4 uppercase tracking-widest">All Technologies</p>
        <div className="flex flex-wrap gap-2">
          {[
            'PHP', 'Laravel', 'JavaScript', 'React', 'Node.js',
            'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'MySQL',
            'Git', 'GitHub', 'VS Code', 'REST API',
            'Microsoft Office',
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 rounded-full text-xs font-mono border border-bg-border bg-bg-secondary text-ink-secondary hover:border-accent-blue/50 hover:text-ink-primary transition-colors cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
