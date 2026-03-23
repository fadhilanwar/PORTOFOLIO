import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Users, Calendar, Target } from 'lucide-react'

const contributions = [
  {
    icon:  Target,
    title: 'Program Lead – RPL Peduli',
    desc:  'Memimpin dan mengoordinasikan seluruh anggota tim dalam perencanaan dan implementasi program pengabdian masyarakat berbasis teknologi.',
  },
  {
    icon:  Calendar,
    title: 'Program Planning & Budgeting',
    desc:  'Menyusun target kegiatan, timeline pelaksanaan, serta mengelola anggaran selama satu periode kepengurusan penuh.',
  },
  {
    icon:  Users,
    title: 'Community Tech Education',
    desc:  'Menginisiasi dan menyelenggarakan kegiatan edukasi teknologi kepada masyarakat umum sebagai wujud tanggung jawab sosial mahasiswa.',
  },
]

export default function Leadership() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <section id="leadership" className="py-24 px-6 max-w-6xl mx-auto">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-14"
      >
        <p className="font-mono text-xs text-accent-blue mb-3 tracking-widest uppercase">
          Leadership &amp; Organization
        </p>
        <h2 className="font-display text-4xl text-ink-primary mb-3">
          Lebih dari sekadar kode
        </h2>
        <p className="text-ink-secondary max-w-lg">
          Teknologi paling berdampak ketika menyentuh komunitas secara langsung.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Org card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="bg-bg-card border border-bg-border rounded-2xl p-7"
        >
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center flex-shrink-0">
              <Users size={20} className="text-accent-blue" />
            </div>
            <div>
              <h3 className="text-ink-primary font-semibold">HIMARPL</h3>
              <p className="text-sm text-accent-blue">Himpunan Mahasiswa Rekayasa Perangkat Lunak</p>
              <p className="text-xs text-ink-muted mt-0.5 font-mono">Staf Dept. Pengabdian Masyarakat · Jan – Des 2025</p>
            </div>
          </div>

          <blockquote className="border-l-2 border-accent-blue/30 pl-4 mb-6">
            <p className="text-ink-secondary text-sm italic leading-relaxed">
              "Bergabung di HIMARPL mengajarkan saya bahwa leadership sejati bukan soal posisi,
              tapi soal inisiatif — menciptakan dampak nyata bagi masyarakat melalui teknologi."
            </p>
          </blockquote>

          <div className="flex flex-wrap gap-2">
            {['Leadership', 'Community Service', 'Project Planning', 'Budgeting'].map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full text-xs border border-bg-border text-ink-muted bg-bg-secondary"
              >
                {tag}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Contribution list */}
        <div className="space-y-4">
          {contributions.map((c, i) => {
            const Icon = c.icon
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex gap-4 bg-bg-card border border-bg-border rounded-xl p-5 hover:border-accent-blue/30 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-accent-blue/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={15} className="text-accent-blue" />
                </div>
                <div>
                  <h4 className="text-ink-primary text-sm font-semibold mb-1">{c.title}</h4>
                  <p className="text-ink-secondary text-sm leading-relaxed">{c.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
