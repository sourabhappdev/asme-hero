import { useEffect, useRef } from 'react'
import Hls from 'hls.js'

const HLS_URL =
  'https://stream.mux.com/kimF2ha9zLrX64H00UgLGPflCzNtl1T0215MlAmeOztv8.m3u8'

interface BackgroundVideoProps {
  onReady?: () => void
}

export default function BackgroundVideo({ onReady }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleReady = () => onReady?.()
    video.addEventListener('canplay', handleReady)
    video.addEventListener('loadeddata', handleReady)

    if (Hls.isSupported()) {
      const hls = new Hls()
      hls.on(Hls.Events.ERROR, (_event, data) => {
        if (data.fatal) onReady?.()
      })
      hls.loadSource(HLS_URL)
      hls.attachMedia(video)
      return () => {
        video.removeEventListener('canplay', handleReady)
        video.removeEventListener('loadeddata', handleReady)
        hls.destroy()
      }
    } else if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = HLS_URL
      return () => {
        video.removeEventListener('canplay', handleReady)
        video.removeEventListener('loadeddata', handleReady)
      }
    }
  }, [onReady])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <video
        ref={videoRef}
        className="w-full h-full object-cover opacity-100"
        autoPlay
        muted
        loop
        playsInline
      />
    </div>
  )
}
