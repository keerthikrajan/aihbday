import { motion } from 'framer-motion'

const funnyLines = [
  "Breaking News: Aishu still can't decide what to eat 😭",
  'Mood swings loading...',
  'Too much attitude detected ⚠️',
]

function FunPage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-16 pt-28 text-center md:px-8">
      <h1 className="text-4xl font-extrabold md:text-6xl">Aishu’s Funny World 😂</h1>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {funnyLines.map((line, idx) => (
          <motion.article
            key={line}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.18 }}
            className="glass-card"
          >
            <motion.div
              animate={{ rotate: [0, -10, 10, 0], y: [0, -8, 0] }}
              transition={{ duration: 1.8, repeat: Number.POSITIVE_INFINITY, delay: idx * 0.2 }}
              className="mb-3 text-5xl"
            >
              {idx === 0 ? '🍟' : idx === 1 ? '🤯' : '😎'}
            </motion.div>
            <p className="text-pink-100">{line}</p>
          </motion.article>
        ))}
      </div>
    </main>
  )
}

export default FunPage
