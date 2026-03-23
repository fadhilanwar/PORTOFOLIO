import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" ref={ref} className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs text-accent-blue mb-4 tracking-widest uppercase">
            About Me
          </p>
          <h2 className="font-display text-4xl text-ink-primary mb-6 leading-snug">
            Membangun solusi digital<br />
            <em className="not-italic text-gradient-blue">yang benar-benar bekerja</em>
          </h2>
          <div className="space-y-4 text-ink-secondary leading-relaxed">
            <p>
              Mahasiswa S1 Rekayasa Perangkat Lunak di Universitas Pendidikan Indonesia dengan
pengalaman praktis mengembangkan sistem manajemen aset berbasis Laravel di PT
Dirgantara Indonesia. Memiliki ketelitian tinggi dalam memproses data digital, logika
pemecahan masalah yang kuat. 

            </p>
            <p>
              Pengalaman nyata saya di <span className="text-ink-primary font-medium">PT Dirgantara Indonesia</span> sebagai
              Junior IT Developer telah menempa kemampuan saya dalam menerjemahkan kebutuhan bisnis
              yang kompleks menjadi sistem digital yang terukur — mengubah proses manual menjadi
              solusi real-time berbasis Laravel.
            </p>
            <p>
              Saat ini mencari peluang untuk berkontribusi secara
              langsung di proyek IT untuk mengaplikasikan kemampuan profesional dalam
              pengembangan aplikasi web yang efisien serta mencari peluang kerja paruh waktu
              (part-time) atau proyek lepas sebagai Software Engineer untuk memberikan solusi
              teknis yang berdampak nyata.
            </p>
          </div>
        </motion.div>

        {/* Stats card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { value: '3.75',  label: 'GPA / 4.00 (ongoing)',          note: 'Universitas Pendidikan Indonesia' },
            { value: '3+',    label: 'Projects Shipped',     note: 'From internship to production' },
            { value: '2+',    label: 'Years Building',       note: 'Web & software development' },
            { value: '10+',   label: 'Tech Stack',           note: 'Laravel, React, MySQL & more' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-bg-card border border-bg-border rounded-2xl p-5 hover:border-accent-blue/40 transition-colors duration-300"
            >
              <p className="font-display text-3xl text-ink-primary mb-1">{stat.value}</p>
              <p className="text-sm font-medium text-ink-secondary mb-1">{stat.label}</p>
              <p className="text-xs text-ink-muted">{stat.note}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
