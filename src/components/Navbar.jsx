import { useEffect, useState } from 'react'

import { Link, useLocation } from 'react-router-dom'

import logo from '../assets/logo.png'


function Navbar() {
  const location = useLocation()

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [desktopProductsOpen, setDesktopProductsOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)

  const navItems = [
    { label: 'Home', to: '/' },

    { label: 'About Us', to: '/about' },

    {
      label: 'Products',
      to: '',

      products: [
        { label: 'Microgreens', to: '' },
        { label: 'Dhvani Plantation Kit', to: '' },
        { label: 'Honey Bee', to: '/honey-bee' },
      ],
    },

    { label: 'Business & Collaboration', to: '/business' },

    { label: 'FAQ', to: '' },
  ]

  const contactLink = {
    label: 'Contact Us',
    to: '/contact',
  }

  const desktopLinkClass =
    'group relative flex items-center gap-2 whitespace-nowrap px-3 py-3 text-[16px] font-semibold text-[var(--text-main)] transition-colors duration-300 hover:text-[var(--hover-green)]'

  const mobileLinkClass =
    'flex w-full max-w-full items-center justify-between border-b border-[var(--border-light)] py-[17px] text-left text-[17px] font-semibold text-[var(--text-main)] transition-colors duration-300 hover:text-[var(--hover-green)]'

  const contactButtonClass =
    'group inline-flex items-center gap-3 rounded-full bg-[var(--hover-green)] py-2 pl-6 pr-2 font-semibold text-white shadow-[0_10px_30px_rgba(13,119,94,0.18)] transition-all duration-300 hover:-translate-y-[2px] hover:bg-[var(--hover-green)] hover:shadow-[0_14px_38px_rgba(13,119,94,0.26)]'

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
    setMobileProductsOpen(false)
  }

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
        setMobileProductsOpen(false)
        setDesktopProductsOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  return (
    <>
      {/* ==================== NAVBAR ==================== */}

      <header className="fixed left-0 top-0 z-50 w-full max-w-full border-b border-[var(--border-light)] bg-[var(--bg-main)]">

        <div className="mx-auto flex min-h-[88px] w-full max-w-full items-center justify-between gap-3 overflow-hidden px-4 min-[360px]:px-5 sm:min-h-[94px] sm:px-7 xl:grid xl:max-w-[1440px] xl:grid-cols-[auto_1fr_auto] xl:gap-8 xl:overflow-visible xl:px-14">

          {/* ==================== BRAND ==================== */}

          <Link
            to="/"
            aria-label="Dhvani Home"
            className="group flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden min-[360px]:gap-3 xl:flex-none xl:overflow-visible"
          >

            {/* ==================== LOGO EFFECT ==================== */}
            <div className="relative flex shrink-0 items-center justify-center">

              <span className="pointer-events-none absolute h-[48px] w-[48px] rounded-full bg-[#dceccf]/70 opacity-70 blur-[6px] animate-pulse transition-all duration-700 group-hover:scale-[1.18] group-hover:bg-[#cfe8bd] min-[360px]:h-[54px] min-[360px]:w-[54px] sm:h-[64px] sm:w-[64px] xl:h-[70px] xl:w-[70px]" />

              <img
                src={logo}
                alt="Dhvani Live"
                className="relative z-10 h-[52px] w-auto shrink-0 object-contain drop-shadow-[0_4px_8px_rgba(86,129,41,0.15)] transition-all duration-700 ease-out group-hover:scale-[1.05] min-[360px]:h-[58px] sm:h-[70px] xl:h-[78px]"
              />

            </div>

            <div className="min-w-0 overflow-hidden xl:overflow-visible">

              <span className="block truncate text-[18px] font-bold leading-none text-[var(--brand-dark)] min-[340px]:text-[19px] min-[360px]:text-[21px] sm:text-[24px] xl:text-[26px]">
                Dhvani Live
              </span>

              <span className="mt-1.5 block truncate text-[8px] font-semibold leading-none text-[var(--brand-brown)] min-[340px]:text-[9px] min-[360px]:text-[15px] sm:text-[11px] xl:whitespace-nowrap xl:text-[14px]">
                A Voice Towards Nature
              </span>

            </div>

          </Link>

          {/* ==================== DESKTOP NAVIGATION ==================== */}

          <nav className="hidden items-center justify-center gap-3 xl:flex 2xl:gap-5">

            {navItems.map((item) =>
              item.products ? (

                /* ==================== PRODUCTS ==================== */

                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDesktopProductsOpen(true)}
                  onMouseLeave={() => setDesktopProductsOpen(false)}
                >

                  <button
                    type="button"
                    onClick={() =>
                      setDesktopProductsOpen((previous) => !previous)
                    }
                    aria-expanded={desktopProductsOpen}
                    className={desktopLinkClass}
                  >

                    <span>{item.label}</span>

                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className={`h-4 w-4 transition-transform duration-300 ${desktopProductsOpen ? 'rotate-180' : ''
                        }`}
                    >

                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m6 9 6 6 6-6"
                      />

                    </svg>

                    <span
                      className={`absolute bottom-[4px] left-1/2 h-[2px] -translate-x-1/2 bg-[var(--hover-green)] transition-all duration-300 ${desktopProductsOpen
                          ? 'w-[55%]'
                          : 'w-0 group-hover:w-[55%]'
                        }`}
                    />

                  </button>

                  {/* ==================== DESKTOP DROPDOWN ==================== */}

                  <div
                    className={`absolute left-1/2 top-full w-[310px] -translate-x-1/2 pt-4 transition-all duration-300 ${desktopProductsOpen
                        ? 'visible translate-y-0 opacity-100'
                        : 'invisible -translate-y-2 opacity-0'
                      }`}
                  >

                    <div className="overflow-hidden rounded-[18px] border border-[var(--border-light)] bg-[var(--white)] p-2 shadow-[0_22px_60px_rgba(17,17,17,0.11)]">

                      {item.products.map((product) =>
                        product.to ? (

                          <Link
                            key={product.label}
                            to={product.to}
                            onClick={() =>
                              setDesktopProductsOpen(false)
                            }
                            className="group flex w-full items-center gap-3 rounded-[13px] px-4 py-[15px] text-left transition-all duration-300 hover:bg-[var(--bg-main)]"
                          >

                            <span className="text-[16px] font-semibold text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--hover-green)]">
                              {product.label}
                            </span>

                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--text-main)] transition-all duration-300 group-hover:border-[var(--hover-green)] group-hover:bg-[var(--hover-green)] group-hover:text-white">

                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-[2px]"
                              >

                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 12h14m-6-6 6 6-6 6"
                                />

                              </svg>

                            </span>

                          </Link>

                        ) : (

                          <button
                            key={product.label}
                            type="button"
                            onClick={() =>
                              setDesktopProductsOpen(false)
                            }
                            className="group flex w-full items-center gap-3 rounded-[13px] px-4 py-[15px] text-left transition-all duration-300 hover:bg-[var(--bg-main)]"
                          >

                            <span className="text-[16px] font-semibold text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--hover-green)]">
                              {product.label}
                            </span>

                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--text-main)] transition-all duration-300 group-hover:border-[var(--hover-green)] group-hover:bg-[var(--hover-green)] group-hover:text-white">

                              <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-[2px]"
                              >

                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  d="M5 12h14m-6-6 6 6-6 6"
                                />

                              </svg>

                            </span>

                          </button>

                        ),
                      )}

                    </div>

                  </div>

                </div>

              ) : item.to ? (

                /* ==================== DESKTOP LINK ==================== */

                <Link
                  key={item.label}
                  to={item.to}
                  className={desktopLinkClass}
                >

                  {item.label}

                  <span
                    className={`absolute bottom-[4px] left-1/2 h-[2px] -translate-x-1/2 bg-[var(--hover-green)] transition-all duration-300 ${location.pathname === item.to
                        ? 'w-[55%]'
                        : 'w-0 group-hover:w-[55%]'
                      }`}
                  />

                </Link>

              ) : (

                /* ==================== DESKTOP PLACEHOLDER ==================== */

                <button
                  key={item.label}
                  type="button"
                  className={desktopLinkClass}
                >

                  {item.label}

                  <span className="absolute bottom-[4px] left-1/2 h-[2px] w-0 -translate-x-1/2 bg-[var(--hover-green)] transition-all duration-300 group-hover:w-[55%]" />

                </button>

              ),
            )}

          </nav>

          {/* ==================== DESKTOP CONTACT ==================== */}

          <div className="hidden justify-self-end xl:block">

            {contactLink.to ? (

              <Link
                to={contactLink.to}
                className={`${contactButtonClass} min-h-[54px] text-[16px]`}
              >

                {contactLink.label}

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--hover-green)]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-[2px]"
                  >

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6 6 6-6 6"
                    />

                  </svg>

                </span>

              </Link>

            ) : (

              <button
                type="button"
                className={`${contactButtonClass} min-h-[54px] text-[16px]`}
              >

                {contactLink.label}

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--hover-green)]">

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-[2px]"
                  >

                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6 6 6-6 6"
                    />

                  </svg>

                </span>

              </button>

            )}

          </div>

          {/* ==================== MOBILE MENU BUTTON ==================== */}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--white)] text-[var(--text-main)] shadow-[0_4px_14px_rgba(17,17,17,0.06)] transition-all duration-300 hover:border-[var(--hover-green)] hover:bg-[var(--hover-green)] hover:text-white min-[360px]:h-11 min-[360px]:w-11 xl:hidden"
          >

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-5 w-5 min-[360px]:h-6 min-[360px]:w-6"
            >

              <path
                strokeLinecap="round"
                d="M4 7h16M4 12h16M4 17h16"
              />

            </svg>

          </button>

        </div>

      </header>

      {/* ==================== NAVBAR SPACE ==================== */}

      <div className="h-[88px] w-full sm:h-[94px]" />

      {/* ==================== MOBILE MENU ==================== */}

      {mobileMenuOpen && (
        <>
          {/* ==================== MOBILE OVERLAY ==================== */}

          <div
            onClick={closeMobileMenu}
            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[2px] xl:hidden"
          />

          {/* ==================== MOBILE DRAWER ==================== */}

          <aside
            aria-label="Mobile navigation"
            className="fixed right-0 top-0 z-[70] h-[100dvh] w-[90vw] max-w-[410px] touch-pan-y overflow-hidden overscroll-x-none bg-[var(--bg-main)] shadow-[-25px_0_70px_rgba(0,0,0,0.14)] xl:hidden"
          >
            {/* ==================== MOBILE DRAWER HEADER ==================== */}

            <div className="flex min-h-[88px] w-full max-w-full items-center justify-between gap-3 overflow-hidden border-b border-[var(--border-light)] px-4 min-[360px]:px-5 sm:min-h-[92px] sm:px-6">
              <Link
                to="/"
                onClick={closeMobileMenu}
                aria-label="Dhvani Home"
                className="flex min-w-0 flex-1 items-center gap-2.5 overflow-hidden min-[360px]:gap-3"
              >
                <img
                  src={logo}
                  alt="Dhvani Live"
                  className="h-[52px] w-auto shrink-0 object-contain min-[360px]:h-[58px] sm:h-[62px]"
                />

                <div className="min-w-0 overflow-hidden">
                  <span className="block truncate text-[18px] font-bold leading-none text-[var(--brand-dark)] min-[360px]:text-[20px] sm:text-[21px]">
                    Dhvani Live
                  </span>

                  <span className="mt-1.5 block truncate text-[12px] font-semibold leading-none text-[var(--brand-brown)] min-[340px]:text-[15px] min-[360px]:text-[16px] sm:text-[15px] xl:whitespace-nowrap xl:text-[15px]">
                    A Voice Towards Nature
                  </span>
                </div>
              </Link>

              {/* ==================== CLOSE BUTTON ==================== */}

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close navigation menu"
                className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] bg-[var(--white)] text-[var(--text-main)] transition-all duration-300 hover:border-[var(--hover-green)] hover:bg-[var(--hover-green)] hover:text-white min-[360px]:h-10 min-[360px]:w-10"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-5 w-5"
                >
                  <path
                    strokeLinecap="round"
                    d="M6 6l12 12M18 6 6 18"
                  />
                </svg>
              </button>
            </div>

            {/* ==================== MOBILE CONTENT ==================== */}

            <div className="h-[calc(100dvh-88px)] w-full max-w-full touch-pan-y overflow-x-hidden overflow-y-auto overscroll-x-none px-4 py-6 min-[360px]:px-5 sm:h-[calc(100dvh-92px)] sm:px-6">
              <nav className="flex w-full max-w-full flex-col overflow-x-hidden">
                {navItems.map((item) =>
                  item.products ? (

                    /* ==================== MOBILE PRODUCTS ==================== */

                    <div
                      key={item.label}
                      className="w-full max-w-full overflow-x-hidden border-b border-[var(--border-light)]"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileProductsOpen((previous) => !previous)
                        }
                        aria-expanded={mobileProductsOpen}
                        className="flex w-full max-w-full items-center justify-between py-[17px] text-left text-[17px] font-semibold text-[var(--text-main)] transition-colors duration-300 hover:text-[var(--hover-green)]"
                      >
                        <span>{item.label}</span>

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className={`h-5 w-5 shrink-0 transition-transform duration-300 ${mobileProductsOpen ? 'rotate-180' : ''
                            }`}
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m6 9 6 6 6-6"
                          />
                        </svg>
                      </button>

                      {/* ==================== MOBILE DROPDOWN ==================== */}

                      <div
                        className={`grid w-full max-w-full overflow-hidden transition-all duration-500 ${mobileProductsOpen
                            ? 'grid-rows-[1fr] pb-4'
                            : 'grid-rows-[0fr]'
                          }`}
                      >
                        <div className="min-h-0 min-w-0 overflow-hidden">
                          <div className="w-full max-w-full overflow-hidden rounded-[16px] border border-[var(--border-light)] bg-[var(--white)] p-1.5">
                            {item.products.map((product) =>
                              product.to ? (
                                <Link
                                  key={product.label}
                                  to={product.to}
                                  onClick={closeMobileMenu}
                                  className="group flex w-full max-w-full items-center gap-3 overflow-hidden rounded-[12px] px-3 py-[14px] transition-all duration-300 hover:bg-[var(--bg-main)] min-[360px]:px-4"
                                >
                                  <span className="min-w-0 break-words text-[15px] font-semibold text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--hover-green)]">
                                    {product.label}
                                  </span>

                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--hover-green)] transition-all duration-300 group-hover:border-[var(--hover-green)] group-hover:bg-[var(--hover-green)] group-hover:text-white">
                                    →
                                  </span>
                                </Link>
                              ) : (
                                <button
                                  key={product.label}
                                  type="button"
                                  className="group flex w-full max-w-full items-center gap-3 overflow-hidden rounded-[12px] px-3 py-[14px] text-left transition-all duration-300 hover:bg-[var(--bg-main)] min-[360px]:px-4"
                                >
                                  <span className="min-w-0 break-words text-[15px] font-semibold text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--hover-green)]">
                                    {product.label}
                                  </span>

                                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--hover-green)] transition-all duration-300 group-hover:border-[var(--hover-green)] group-hover:bg-[var(--hover-green)] group-hover:text-white">
                                    →
                                  </span>
                                </button>
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : item.to ? (

                    /* ==================== MOBILE LINK ==================== */

                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={closeMobileMenu}
                      className={mobileLinkClass}
                    >
                      {item.label}
                    </Link>
                  ) : (

                    /* ==================== MOBILE PLACEHOLDER ==================== */

                    <button
                      key={item.label}
                      type="button"
                      className={mobileLinkClass}
                    >
                      {item.label}
                    </button>
                  ),
                )}
              </nav>

              {/* ==================== MOBILE CONTACT ==================== */}

              {contactLink.to ? (
                <Link
                  to={contactLink.to}
                  onClick={closeMobileMenu}
                  className={`${contactButtonClass} mt-8 min-h-[54px] w-full max-w-full overflow-hidden text-[16px]`}
                >
                  <span className="min-w-0">
                    {contactLink.label}
                  </span>

                  <span className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[var(--hover-green)]">
                    →
                  </span>
                </Link>
              ) : (
                <button
                  type="button"
                  className={`${contactButtonClass} mt-8 min-h-[54px] w-full max-w-full overflow-hidden text-[16px]`}
                >
                  <span className="min-w-0">
                    {contactLink.label}
                  </span>

                  <span className="ml-auto flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[var(--hover-green)]">
                    →
                  </span>
                </button>
              )}
            </div>
          </aside>
        </>
      )}
    </>
  )
}

export default Navbar