import { useEffect, useRef } from 'react'

function CursorFollower() {
  const cursorRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current

    if (!cursor) return

    const finePointer = window.matchMedia('(pointer: fine)')

    if (!finePointer.matches) {
      cursor.style.display = 'none'
      return
    }

    let mouseX = 0
    let mouseY = 0

    let cursorX = 0
    let cursorY = 0

    let animationFrameId

    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.28
      cursorY += (mouseY - cursorY) * 0.28

      cursor.style.left = `${cursorX}px`
      cursor.style.top = `${cursorY}px`

      animationFrameId = requestAnimationFrame(animateCursor)
    }

    const handleMouseMove = (event) => {
      mouseX = event.clientX
      mouseY = event.clientY

      cursor.style.opacity = '1'

      const clickable = event.target.closest(
        'a, button, [role="button"], input, select, textarea, label'
      )

      if (clickable) {
        cursor.style.width = '46px'
        cursor.style.height = '46px'
        cursor.style.borderColor = '#729F10'
        cursor.style.backgroundColor = 'rgba(114, 159, 16, 0.06)'
      } else {
        cursor.style.width = '40px'
        cursor.style.height = '40px'
        cursor.style.borderColor = '#16857C'
        cursor.style.backgroundColor = 'transparent'
      }
    }

    const handleMouseLeave = () => {
      cursor.style.opacity = '0'
    }

    const handleMouseEnter = () => {
      cursor.style.opacity = '1'
    }

    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    animationFrameId = requestAnimationFrame(animateCursor)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)

      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <div
      ref={cursorRef}
      className="
        pointer-events-none
        fixed
        z-[9999]
        hidden
        h-10
        w-10
        -translate-x-1/2
        -translate-y-1/2
        items-center
        justify-center
        rounded-full
        border
        border-[#16857C]
        opacity-0
        transition-[width,height,border-color,background-color,opacity]
        duration-200
        md:flex
      "
    >
      {/* CENTER DOT */}
      <span className="h-[9px] w-[9px] rounded-full bg-[#45414A]" />
    </div>
  )
}

export default CursorFollower