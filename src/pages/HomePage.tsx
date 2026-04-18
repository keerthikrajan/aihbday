import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import img1 from "../assets/aishu1.jpeg";
import img2 from "../assets/aishu2.jpeg";
import img3 from "../assets/aishu3.jpeg";
import img4 from "../assets/aishu4.jpeg";
import img5 from "../assets/aishu5.jpeg";
import img6 from "../assets/rahulss.jpeg";

const memories = [
  { img: img1, caption: 'Little Aishu era 👶' },
  { img: img2, caption: 'Glow-up loading... ✨' },
  { img: img3, caption: 'Still the same drama queen 😌' },
  { img: img4, caption: "Shanmuga Priya's sister 😎" },
  { img: img5, caption: 'Our forever gang ❤️' },
]

const friends = [
  { name: 'Rajan', line: 'Trisha va Vijay kuda sethi veikiren 😏' },
  { name: 'Ashwin', line: 'Sandy ah unkuda sethi veikiren 😂' },
  { name: 'Thiyaz', line: 'Rahul ah unkuda sethi veikiren 🤣' },
  { name: 'Rahul', line: 'Naaney unaya kattikiren ice kutty 😌❤️' },
]

const dadAdvice = ['Study pannunga 😤', 'Time ku sapdunga 🍛', 'Phone konjam kammi pannunga 📵']

function HomePage() {
  const [showSurprise, setShowSurprise] = useState(false)
  const [advice, setAdvice] = useState('')
  const hearts = useMemo(() => Array.from({ length: 18 }, (_, i) => i), [])

  return (
    <main className="relative overflow-hidden px-4 pb-24 pt-24 md:px-8">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {hearts.map((heart, idx) => (
          <motion.span
            key={heart}
            className="absolute text-pink-200/70"
            initial={{ y: '100vh', x: `${idx * 7}%`, opacity: 0 }}
            animate={{ y: '-20vh', opacity: [0, 0.8, 0] }}
            transition={{ duration: 10 + (idx % 5), repeat: Number.POSITIVE_INFINITY, delay: idx * 0.4 }}
          >
            💖
          </motion.span>
        ))}
      </div>

      <section className="mx-auto mb-16 max-w-5xl text-center">
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-4xl font-extrabold md:text-7xl"
        >
          Happy Birthday Aishu 💖
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mx-auto mt-4 max-w-2xl text-lg text-pink-100 md:text-2xl"
        >
          From your crazy gang of 5
        </motion.p>
      </section>

      <section className="mx-auto mb-16 max-w-6xl">
        <h2 className="mb-6 text-center text-3xl font-bold">Memory Gallery 📸</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {memories.map((memory, idx) => (
            <motion.article
              key={memory.img}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: idx * 0.08 }}
              className="glass-card group overflow-hidden"
            >
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={memory.img}
                  alt={memory.caption}
                  className="h-64 w-full object-cover transition duration-500 group-hover:scale-110 group-hover:shadow-glow"
                />
              </div>
              <p className="mt-3 text-sm text-pink-100">{memory.caption}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-16 max-w-6xl">
        <h2 className="mb-6 text-center text-3xl font-bold">Friends Zone 👥</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {friends.map((friend, idx) => (
            <motion.div
              key={friend.name}
              className="glass-card"
              initial={{ opacity: 0, x: idx % 2 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold text-white">{friend.name}</h3>
              <p className="mt-2 text-pink-100">{friend.line}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mb-16 max-w-4xl">
        <motion.div
          className="glass-card text-center"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-4 text-3xl font-bold">Rahul’s Special Corner 💌</h2>
          <img src={img6} alt="Rahul" className="mx-auto h-64 w-64 rounded-2xl object-cover shadow-glow" />
          <motion.p
            className="mt-4 text-xl text-pink-100"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY }}
          >
            Hi pondatii... saptiya..? 😌❤️
          </motion.p>
        </motion.div>
      </section>

      <section className="mx-auto mb-16 max-w-5xl">
        <h2 className="mb-6 text-center text-3xl font-bold">Mr. Aravind Zone 😎</h2>
        <div className="glass-card text-center">
          <motion.div
            initial={{ x: -120, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="mx-auto mb-4 h-36 w-36 rounded-full bg-gradient-to-b from-amber-200 to-orange-400 p-2 shadow-xl"
          >
            <div className="flex h-full items-center justify-center rounded-full bg-slate-900 text-6xl">🧔🏻</div>
          </motion.div>
          <p className="text-lg text-pink-100">Naan Aishu oda appa 😎</p>
          <p className="text-lg text-pink-100">Strict-ah irupen… aana romba care pannuvan ❤️</p>
          <p className="text-lg text-pink-100">Aishu ah nalla pathukonga boys 😏</p>
          <button
            onClick={() => setAdvice(dadAdvice[Math.floor(Math.random() * dadAdvice.length)])}
            className="mt-4 rounded-full bg-pink-500 px-6 py-3 font-semibold transition hover:bg-pink-400"
          >
            Press for Dad Advice
          </button>
          {advice && <p className="mt-4 text-xl font-semibold text-amber-200">{advice}</p>}
        </div>
      </section>

      <section className="mx-auto max-w-4xl text-center">
        <button
          onClick={() => setShowSurprise(true)}
          className="rounded-full bg-white px-8 py-3 text-lg font-bold text-fuchsia-900 transition hover:scale-105"
        >
          Click for Surprise 🎁
        </button>

        {showSurprise && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative mt-8">
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              {Array.from({ length: 35 }, (_, i) => (
                <motion.span
                  key={i}
                  className="absolute text-xl"
                  initial={{ y: -20, x: `${(i * 13) % 100}%` }}
                  animate={{ y: 300, rotate: 360, opacity: [1, 1, 0] }}
                  transition={{ duration: 2.8 + (i % 4), repeat: Number.POSITIVE_INFINITY, delay: i * 0.05 }}
                >
                  🎉
                </motion.span>
              ))}
            </div>
            <img src={img5} alt="Aishu group" className="mx-auto h-72 w-full rounded-2xl object-cover md:h-96" />
            <p className="mt-4 text-3xl font-bold text-pink-200">We love you Aishu ❤️</p>
          </motion.div>
        )}
      </section>
    </main>
  )
}

export default HomePage
