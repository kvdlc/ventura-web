import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { cn } from '~/lib/utils'

export function VolverArriba() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver arriba"
      className={cn(
        'fixed bottom-24 right-5 z-40 hidden size-12 sm:flex items-center justify-center rounded-full border border-ventura-morado/40 bg-white/90 text-ventura-morado shadow-lg backdrop-blur transition-all duration-500 ease-out hover:bg-ventura-morado hover:text-white',
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
      )}
    >
      <ArrowUp className="size-5" />
    </button>
  )
}
