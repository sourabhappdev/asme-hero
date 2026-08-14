import { motion } from 'motion/react'
import { Globe } from 'lucide-react'

export default function SplashScreen() {
  return (
    <motion.div
      key="splash"
      exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center gap-10"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3"
        >
          <Globe className="w-7 h-7 text-white" />
          <span
            className="text-white text-4xl md:text-5xl"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Asme
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="text-white/55 text-[10px] font-medium tracking-[0.35em] uppercase"
        >
          Loading experience
        </motion.p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
        className="liquid-glass rounded-full px-6 py-4"
      >
        <div className="w-40 h-px bg-white/10 overflow-hidden rounded-full">
          <motion.div
            className="h-full bg-white/80 rounded-full"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{
              duration: 1.3,
              ease: 'easeInOut',
              repeat: Infinity,
              repeatType: 'reverse',
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
