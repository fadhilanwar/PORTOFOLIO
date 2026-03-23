import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Briefcase, GraduationCap, ArrowUpRight } from 'lucide-react'

const experiences = [
  {
    type:     'work',
    company:  'PT Dirgantara Indonesia',
    role:     'Junior IT Developer / Programmer',
    period:   'Apr 2024 – Jun 2024',
    location: 'Bandung, Jawa Barat',
    summary:
      'Mendigitalisasi sistem manajemen aset Divisi Diklat — dari proses pencatatan manual menjadi aplikasi berbasis web real-time menggunakan Laravel.',
    highlights: [
      'Merancang & membangun Asset Management System dari nol: skema database, UI, hingga laporan inventaris siap cetak.',
      'Mengimplementasikan fitur pengelolaan data pegawai & penjadwalan training terintegrasi, menggantikan alur kerja manual.',
      'Membuat reporting module real-time dengan export, memangkas waktu pelaporan divisi secara signifikan.',
    ],
    stack: ['Laravel', 'MySQL', 'Bootstrap', 'Git', 'GitHub', 'HTML/CSS'],
  },
  {
    type:     'education',
    company:  'Universitas Pendidikan Indonesia',
    role:     'S1 - Rekayasa Perangkat Lunak',
    period:   'Agu 2024 – Sekarang',
    location: 'Bandung, Jawa Barat',
    summary:
      'Menempuh studi Sarjana Komputer dengan IPK 3.75/4.00. Aktif dalam magang, organisasi mahasiswa, dan proyek-proyek software engineering.',
    highlights: [
      'Mata kuliah relevan: Pemrograman Web, Manajemen Proyek Perangkat Lunak, Struktur Data & Algoritma.',
      'Aktif di HIMARPL sebagai Staf Departemen Pengabdian Pada Masyarakat.',
      'Meraih nilai sempurna (4.00/4.00) pada mata kuliah Pengembangan Project Perangkat Lunak.',
    ],
    stack: ['Python', 'C++', 'Java', 'OOP', 'MySQL', 'HTML/CSS', 'Tailwind CSS'],
  },
]

function TimelineItem({ exp, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const Icon = exp.type === 'work' ? Briefcase : GraduationCap

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="relative pl-10 pb-14 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-bg-border" />

      {/* Icon dot */}
      <div className="absolute left-0 top-0 -translate-x-1/2 w-8 h-8 rounded-full bg-bg-card border border-bg-border flex items-center justify-center">
        <Icon size={14} className={exp.type === 'work' ? 'text-accent-blue' : 'text-accent-cyan'} />
      </div>

      {/* Content */}
      <div className="bg-bg-card border border-bg-border rounded-2xl p-6 hover:border-accent-blue/30 transition-colors duration-300 group">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-ink-primary font-semibold">{exp.company}</h3>
              <ArrowUpRight
                size={13}
                className="text-ink-muted opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>
            <p className="text-accent-blue text-sm">{exp.role}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-mono text-ink-muted">{exp.period}</p>
            <p className="text-xs text-ink-muted mt-0.5">{exp.location}</p>
          </div>
        </div>

        {/* Summary */}
        <p className="text-ink-secondary text-sm leading-relaxed mb-4 italic border-l-2 border-accent-blue/30 pl-3">
          {exp.summary}
        </p>

        {/* Highlights */}
        <ul className="space-y-2 mb-5">
          {exp.highlights.map((h) => (
            <li key={h} className="flex gap-2 text-sm text-ink-secondary">
              <span className="mt-1.5 w-1 h-1 rounded-full bg-accent-blue flex-shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        {/* Stack badges */}
        <div className="flex flex-wrap gap-2">
          {exp.stack.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full text-xs font-mono border border-bg-border text-ink-muted bg-bg-secondary"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function ExperienceTimeline() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-accent-blue mb-3 tracking-widest uppercase">
          Experience
        </p>
        <h2 className="font-display text-4xl text-ink-primary">
          Dari kelas ke industri
        </h2>
      </motion.div>

      <div className="max-w-3xl">
        {experiences.map((exp, i) => (
          <TimelineItem key={exp.company} exp={exp} index={i} />
        ))}
      </div>
    </section>
  )
}
