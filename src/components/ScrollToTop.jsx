import { useEffect, useState } from 'react'
import { FaArrowUp } from 'react-icons/fa'

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 350)
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <button
      type="button"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: 'smooth',
        })
      }
      aria-label="Scroll to top"
      className={`fixed bottom-6 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--hover-green)] text-white shadow-[0_8px_25px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.24)] sm:bottom-7 sm:right-7 ${
        visible
          ? 'visible translate-y-0 opacity-100'
          : 'invisible translate-y-4 opacity-0'
      }`}
    >
      <FaArrowUp className="text-[16px]" />
    </button>
  )
}

export default ScrollToTop