import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isMuted, setIsMuted] = useState(true)

  useEffect(() => {
    audioRef.current = new Audio('/birthday-music.mp3')
    audioRef.current.loop = true
    audioRef.current.volume = 0.45

    return () => {
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  const toggleAudio = async () => {
    if (!audioRef.current) return
    if (isMuted) {
      try {
        await audioRef.current.play()
        setIsMuted(false)
      } catch {
        setIsMuted(true)
      }
    } else {
      audioRef.current.pause()
      setIsMuted(true)
    }
  }

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={toggleAudio}
      className="fixed right-4 top-4 z-50 rounded-full border border-white/35 bg-white/25 px-4 py-2 text-sm font-semibold backdrop-blur-md"
    >
      {isMuted ? 'Unmute Music 🔈' : 'Mute Music 🔇'}
    </motion.button>
  )
}

export default MusicToggle
