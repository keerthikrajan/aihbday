import { AnimatePresence, motion } from 'framer-motion'
import { Link, Route, Routes, useLocation } from 'react-router-dom'
import MusicToggle from './components/MusicToggle'
import FunPage from './pages/FunPage'
import HomePage from './pages/HomePage'
import SecretPage from './pages/SecretPage'

const links = [
  { to: '/', label: 'Home' },
  { to: '/fun', label: 'Fun' },
  { to: '/secret', label: 'Secret' },
]

function App() {
  const location = useLocation()

  return (
    <div className="gradient-bg min-h-screen text-white">
      <MusicToggle />
      <nav className="fixed left-1/2 top-4 z-50 flex -translate-x-1/2 gap-2 rounded-full border border-white/30 bg-black/25 px-2 py-2 backdrop-blur-md">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className={`rounded-full px-4 py-2 text-sm transition ${
              location.pathname === link.to
                ? 'bg-white/90 text-fuchsia-900'
                : 'text-white hover:bg-white/20'
            }`}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <Routes location={location}>
            <Route path="/" element={<HomePage />} />
            <Route path="/fun" element={<FunPage />} />
            <Route path="/secret" element={<SecretPage />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default App
