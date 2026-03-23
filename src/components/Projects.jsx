import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import ProjectCard from './ProjectCard'

const projects = [
  {
    title:       'Web Scavenger – Lens Sampah AI',
    tagline:     'Klasifikasi sampah berbasis AI dengan elemen gamifikasi',
    description:
      'Aplikasi edukasi pengelolaan sampah "Kenali Sampahmu, Selamatkan Bumi" yang menggabungkan computer vision AI untuk mengidentifikasi jenis sampah dari foto, dilengkapi sistem poin dan leaderboard untuk mendorong perilaku daur ulang.',
    stack:   ['Laravel', 'Laravel Breeze', 'JavaScript', 'MySQL', 'AI Integration', 'Tailwind CSS', 'HTML/CSS'],
    status:  'school',
    period:  'Nov – Des 2025',
    accent:  'cyan',
    links:   { github: '#' },
  },
  {
    title:       'Natuna GAS – Wholesale Management',
    tagline:     'Manajemen toko grosir kelontong end-to-end',
    description:
      'Sistem manajemen toko grosir skala menengah yang mencakup inventori real-time, manajemen supplier, pencatatan transaksi, dan laporan keuangan otomatis untuk membantu pemilik usaha membuat keputusan berbasis data.',
    stack:   ['Laravel', 'React', 'MySQL', 'Tailwind CSS', 'HTML/CSS'],
    status:  'ongoing',
    period:  '2025 – Sekarang',
    accent:  'emerald',
    links:   { github: '#' },
  },
  {
    title:       'Asset Management System – PT DI',
    tagline:     'Digitalisasi aset perusahaan dari manual ke real-time',
    description:
      'Membangun sistem manajemen aset berbasis web untuk Divisi Diklat PT Dirgantara Indonesia. Mengintegrasikan pencatatan aset, pengelolaan data pegawai, penjadwalan training, dan modul reporting yang siap cetak — menggantikan seluruh alur kerja manual.',
    stack:   ['Laravel', 'MySQL', 'Bootstrap', 'Git', 'GitHub', 'HTML/CSS'],
    status:  'shipped',
    period:  'Apr – Jun 2024',
    accent:  'blue',
    links:   { github: '#' },
  },
  {
    title:       'Toko Elin – Point of Sales',
    tagline:     'POS dengan profit tracker otomatis untuk UMKM',
    description:
      'Sistem kasir dan manajemen stok untuk UMKM Toko Elin. Fitur unggulan: profit tracker otomatis yang menghitung margin per item, riwayat penjualan bulanan, dan alert stok menipis — sehingga pemilik toko bisa fokus berjualan, bukan menghitung manual.',
    stack:   ['Native PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'HTML/CSS'],
    status:  'shipped',
    period:  'Agu – Nov 2023',
    accent:  'amber',
    links:   { github: '#' },
  },
]

export default function Projects() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-accent-blue mb-3 tracking-widest uppercase">
          Featured Projects
        </p>
        <h2 className="font-display text-4xl text-ink-primary mb-3">
          Yang sudah saya bangun
        </h2>
        <p className="text-ink-secondary max-w-lg">
          Dari aplikasi UMKM lokal hingga sistem enterprise — setiap proyek adalah kesempatan untuk memecahkan masalah nyata dengan teknologi.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-5">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
