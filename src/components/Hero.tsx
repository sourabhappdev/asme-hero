import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'

const INITIAL_PLACEHOLDER = 'Enter Your Email Here For Early Access'
const SUBMITTED_PLACEHOLDER = 'You Will Receive Notifications By Email'

function CtaEmail() {
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [typedChars, setTypedChars] = useState(0)

  const placeholder = submitted ? SUBMITTED_PLACEHOLDER : INITIAL_PLACEHOLDER

  useEffect(() => {
    if (!showForm) return
    setTypedChars(0)
    const interval = setInterval(() => {
      setTypedChars((count) => {
        if (count >= placeholder.length) {
          clearInterval(interval)
          return count
        }
        return count + 1
      })
    }, 60)
    return () => clearInterval(interval)
  }, [showForm, placeholder])

  useEffect(() => {
    if (!submitted) return
    const timeout = setTimeout(() => {
      setSubmitted(false)
      setShowForm(false)
    }, 4000)
    return () => clearTimeout(timeout)
  }, [submitted])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="flex justify-center">
      <AnimatePresence mode="wait">
        {!showForm ? (
          <motion.button
            key="button"
            type="button"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={() => setShowForm(true)}
            className="px-10 py-3 text-[14px] font-medium border border-white/10 rounded-full hover:border-white/30 hover:bg-white/[0.02] transition-all duration-300 text-white/90 backdrop-blur-sm cursor-pointer"
          >
            Get early access
          </motion.button>
        ) : (
          <motion.form
            key="form"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onSubmit={handleSubmit}
            className="flex items-center gap-2 pl-5 pr-1.5 py-1.5 text-[14px] font-medium border border-white/20 rounded-full bg-white/[0.02] backdrop-blur-sm w-full max-w-[320px] focus-within:border-white/40 transition-colors duration-300"
          >
            <input
              type="email"
              autoFocus
              placeholder={placeholder.slice(0, typedChars)}
              className="flex-1 min-w-0 bg-transparent outline-none text-white placeholder:text-white/45"
            />
            <button
              type="submit"
              aria-label="Submit email"
              className="bg-white rounded-full p-2.5 text-black shrink-0 cursor-pointer"
            >
              {submitted ? <Check size={16} /> : <ArrowRight size={16} />}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative flex-1 flex flex-col items-center justify-center px-6">
      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center justify-center w-full gap-12">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-[10px] md:text-[11px] font-medium tracking-[0.2em] uppercase mb-4"
        >
          Build a no-code AI app in minutes
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          style={{ fontFamily: "'Instrument Serif', serif" }}
          className="text-4xl md:text-[64px] font-medium tracking-[-0.01em] leading-[1.1] mb-6 bg-gradient-to-b from-white via-white/95 to-white/70 bg-clip-text text-transparent max-w-4xl"
        >
          A new way to think and create
          <br className="hidden md:block" />
          with computers
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="min-h-[50px] mt-2"
        >
          <CtaEmail />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center"
        >
          <a
            href="#"
            className="text-white/80 hover:text-white/40 transition-colors duration-300 text-[13px] font-medium tracking-wide"
          >
            Play Video Demo
          </a>
        </motion.div>
      </div>
    </section>
  )
}
