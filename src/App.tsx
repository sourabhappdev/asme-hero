import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import BackgroundVideo from './components/BackgroundVideo'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SplashScreen from './components/SplashScreen'

const MIN_SPLASH_MS = 1500
const MAX_SPLASH_MS = 8000

export default function App() {
  const [videoReady, setVideoReady] = useState(false)
  const [minElapsed, setMinElapsed] = useState(false)

  useEffect(() => {
    const minTimer = setTimeout(() => setMinElapsed(true), MIN_SPLASH_MS)
    const maxTimer = setTimeout(() => setVideoReady(true), MAX_SPLASH_MS)
    return () => {
      clearTimeout(minTimer)
      clearTimeout(maxTimer)
    }
  }, [])

  const handleReady = useCallback(() => setVideoReady(true), [])

  const showSplash = !videoReady || !minElapsed

  return (
    <>
      <main className="relative bg-black h-screen w-screen flex flex-col overflow-hidden selection:bg-white selection:text-black shrink-0">
        <BackgroundVideo onReady={handleReady} />
        <Navbar />
        <Hero />
      </main>
      <AnimatePresence>{showSplash && <SplashScreen />}</AnimatePresence>
    </>
  )
}
