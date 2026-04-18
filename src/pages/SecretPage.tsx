import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'

const secretText = `Sandy... Thalapathy...
Rendumey thee la mudiyuthu...
Un vazhkai thee la vilalama pathuko...
Nallaru po ❤️`

function SecretPage() {
  const [open, setOpen] = useState(false)
  const flames = useMemo(() => Array.from({ length: 16 }, (_, i) => i), [])

  return (
    <main className="fire-bg relative min-h-screen overflow-hidden px-4 pb-16 pt-28 md:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {flames.map((flame, idx) => (
          <motion.span
            key={flame}
            className="absolute text-2xl"
            initial={{ x: `${idx * 8}%`, y: '100vh', opacity: 0 }}
            animate={{ y: '-10vh', opacity: [0, 0.65, 0] }}
            transition={{ duration: 7 + (idx % 3), repeat: Number.POSITIVE_INFINITY, delay: idx * 0.35 }}
          >
            🔥
          </motion.span>
        ))}
      </div>

      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-4xl font-extrabold md:text-6xl">Important Secret Zone 🔐</h1>
        <button
          onClick={() => setOpen(true)}
          className="mt-10 rounded-full bg-white px-8 py-3 text-lg font-bold text-red-900 transition hover:scale-105"
        >
          Open Important Message 🔐
        </button>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card mx-auto mt-8 max-w-2xl text-left"
          >
            {secretText.split('').map((char, idx) => (
              <motion.span
                key={`${char}-${idx}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.04 }}
                className="whitespace-pre-wrap text-lg text-orange-100"
              >
                {char}
              </motion.span>
            ))}
          </motion.div>
        )}
      </section>
    </main>
  )
}

export default SecretPage
