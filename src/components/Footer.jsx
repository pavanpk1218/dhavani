import { Link } from 'react-router-dom'

import logo from '../assets/logo.png'
import ahlyaLogo from '../assets/ahlya.png'
import ajLogo from '../assets/ajlogo.png'

function Footer() {
  const brandDescription =
    'A thoughtful step towards greener living, sustainable growing and meaningful experiences with nature.'

  const quickLinksTitle = 'Quick Links'
  const productsTitle = 'Products'
  const contactTitle = 'Contact Info'

  const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '' },
    { label: 'Business & Collaboration', to: '' },
    { label: 'FAQ', to: '' },
    { label: 'Contact Us', to: '' },
  ]

  const productLinks = [
    { label: 'Microgreens', to: '' },
    { label: 'Dhvani Plantation Kit', to: '' },
    { label: 'Honey Bee', to: '/honey-bee' },
  ]

  const addressLines = [
    '320, 1st Floor, 16th Cross',
    'Arvinda Nagara, Mysore',
    'Mysuru, Karnataka - 570023',
    'India',
  ]

  const contactNumberLabel = 'Contact Number:'
  const contactNumber = '+91 8088447426'

  const emailLabel = 'Email:'
  const email = 'dhvanilive.co@gmail.com'

  const copyright = '© 2026 Dhvani Live. All Rights Reserved.'

  const developerLabel = 'Designed & Developed by'

  const footerLinkClass =
    'text-left text-[15px] font-semibold leading-6 text-[var(--text-main)] transition-all duration-300 hover:translate-x-1 hover:text-[var(--hover-green)] lg:text-[16px]'

  return (
    <footer className="w-full overflow-hidden border-t-[3px] border-[var(--border-light)] bg-[var(--bg-main)] text-[var(--text-main)]">

      {/* ==================== MAIN FOOTER ==================== */}
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-5 sm:px-7 lg:px-10 lg:pb-9 lg:pt-5 xl:px-14">

        <div className="grid grid-cols-2 gap-x-5 lg:grid-cols-[1.25fr_0.9fr_0.9fr_1.25fr] lg:gap-10 xl:gap-14">

          {/* ==================== BRAND ==================== */}
          <div className="col-span-2 pb-6 lg:col-span-1 lg:pb-0">

            <Link
              to="/"
              aria-label="Dhvani Home"
              className="group inline-flex max-w-full items-center gap-3 lg:gap-4"
            >

              {/* TREE LOGO */}
              <div className="flex shrink-0 items-center justify-center">
                <img
                  src={logo}
                  alt="Dhvani Live"
                  className="h-[82px] w-auto object-contain transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.05] sm:h-[100px] lg:h-[118px]"
                />
              </div>

              {/* BRAND NAME + TAGLINE */}
              <div className="min-w-0">

                <span className="block whitespace-nowrap text-[24px] font-bold leading-none text-[var(--brand-dark)] sm:text-[26px] lg:text-[28px]">
                  Dhvani Live
                </span>

                <span className="mt-1.5 block whitespace-nowrap text-[13px] font-semibold leading-none text-[var(--brand-brown)] lg:mt-2 lg:text-[15px]">
                  A Voice Towards Nature
                </span>

              </div>

            </Link>

            <p className="mt-3 max-w-[370px] border-l-[3px] border-[var(--brand-green)] pl-3 text-[15px] font-semibold leading-6 text-[var(--text-secondary)] lg:border-l-0 lg:pl-0 lg:text-[16px] lg:leading-7 lg:text-[var(--text-main)]">
              {brandDescription}
            </p>

          </div>

          {/* ========================================================= */}
          {/* MOBILE LIGHT LINKS SECTION / DESKTOP CONTENTS             */}
          {/* ========================================================= */}
          <div className="col-span-2 -mx-4 grid grid-cols-2 gap-x-5 border-y border-[var(--border-light)] bg-[var(--bg-soft)] px-4 py-6 sm:-mx-7 sm:px-7 lg:contents">

            {/* ==================== QUICK LINKS ==================== */}
            <div className="min-w-0 lg:col-span-1">

              <h3 className="text-[19px] font-bold text-[var(--brand-dark)] lg:text-[21px] lg:text-[var(--text-main)]">
                {quickLinksTitle}
              </h3>

              {/* MOBILE ACCENT */}
              <span className="mt-2 block h-[3px] w-9 rounded-full bg-[var(--brand-green)] lg:hidden" />

              <div className="mt-4 flex flex-col items-start gap-2.5 lg:mt-5 lg:gap-3">

                {quickLinks.map((link) =>
                  link.to ? (
                    <Link
                      key={link.label}
                      to={link.to}
                      className={footerLinkClass}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      key={link.label}
                      type="button"
                      className={footerLinkClass}
                    >
                      {link.label}
                    </button>
                  ),
                )}

              </div>

            </div>

            {/* ==================== PRODUCTS ==================== */}
            <div className="min-w-0 lg:col-span-1">

              <h3 className="text-[19px] font-bold text-[var(--brand-dark)] lg:text-[21px] lg:text-[var(--text-main)]">
                {productsTitle}
              </h3>

              {/* MOBILE ACCENT */}
              <span className="mt-2 block h-[3px] w-9 rounded-full bg-[var(--brand-green)] lg:hidden" />

              <div className="mt-4 flex flex-col items-start gap-2.5 lg:mt-5 lg:gap-3">

                {productLinks.map((link) =>
                  link.to ? (
                    <Link
                      key={link.label}
                      to={link.to}
                      className={footerLinkClass}
                    >
                      {link.label}
                    </Link>
                  ) : (
                    <button
                      key={link.label}
                      type="button"
                      className={footerLinkClass}
                    >
                      {link.label}
                    </button>
                  ),
                )}

              </div>

            </div>

          </div>

          {/* ==================== CONTACT INFO ==================== */}
          <div className="col-span-2 -mx-4 bg-[var(--white)] px-4 py-6 sm:-mx-7 sm:px-7 lg:col-span-1 lg:mx-0 lg:bg-transparent lg:px-0 lg:py-0">

            <h3 className="text-[19px] font-bold text-[var(--brand-dark)] lg:text-[21px] lg:text-[var(--text-main)]">
              {contactTitle}
            </h3>

            {/* MOBILE ACCENT */}
            <span className="mt-2 block h-[3px] w-10 rounded-full bg-[var(--brand-green)] lg:hidden" />

            {/* ==================== ADDRESS ==================== */}
            <div className="mt-4 flex items-start gap-3 lg:block lg:mt-5">

              {/* MOBILE LOCATION ICON */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="mt-1 h-5 w-5 shrink-0 text-[var(--hover-green)] lg:hidden"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21s7-5.1 7-12a7 7 0 1 0-14 0c0 6.9 7 12 7 12Z"
                />
                <circle cx="12" cy="9" r="2.5" />
              </svg>

              <address className="min-w-0 not-italic text-[15px] font-semibold leading-6 text-[var(--text-main)] lg:text-[16px] lg:leading-7">

                {addressLines.map((line) => (
                  <div key={line}>
                    {line}
                  </div>
                ))}

              </address>

            </div>

            {/* ==================== CONTACT DETAILS ==================== */}
            <div className="mt-4 flex flex-col gap-3 lg:mt-5">

              {/* CONTACT NUMBER */}
              <div className="flex items-start gap-3 lg:flex-wrap lg:items-center lg:gap-2">

                {/* MOBILE PHONE ICON */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="mt-[3px] h-5 w-5 shrink-0 text-[var(--hover-green)] lg:hidden"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5.5 4.5 8 4l2 5-2 1.5a15 15 0 0 0 5.5 5.5L15 14l5 2-.5 2.5c-.2 1-1.1 1.6-2.1 1.5C10 19.2 4.8 14 4 6.6c-.1-1 .5-1.9 1.5-2.1Z"
                  />
                </svg>

                <div className="min-w-0 lg:flex lg:flex-wrap lg:items-center lg:gap-2">

                  <span className="font-bold text-[var(--text-main)]">
                    {contactNumberLabel}
                  </span>

                  <a
                    href="tel:+918088447426"
                    className="block text-[15px] font-semibold text-[var(--text-main)] transition-colors duration-300 hover:text-[var(--hover-green)] lg:text-[16px]"
                  >
                    {contactNumber}
                  </a>

                </div>

              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-3 lg:flex-wrap lg:items-center lg:gap-2">

                {/* MOBILE EMAIL ICON */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="mt-[3px] h-5 w-5 shrink-0 text-[var(--hover-green)] lg:hidden"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4 7 8 6 8-6"
                  />
                </svg>

                <div className="min-w-0 lg:flex lg:flex-wrap lg:items-center lg:gap-2">

                  <span className="font-bold text-[var(--text-main)]">
                    {emailLabel}
                  </span>

                  <a
                    href="mailto:dhvanilive.co@gmail.com"
                    className="block break-all text-[15px] font-semibold text-[var(--text-main)] transition-colors duration-300 hover:text-[var(--hover-green)] lg:text-[16px]"
                  >
                    {email}
                  </a>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ==================== BOTTOM FOOTER ==================== */}
      <div className="border-t-2 border-[var(--border-light)] bg-[var(--bg-soft)] lg:bg-transparent">

        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-3 px-4 py-4 sm:px-7 lg:flex-row lg:justify-between lg:gap-4 lg:px-10 lg:py-2 xl:px-14">

          {/* ==================== COPYRIGHT ==================== */}
          <p className="w-full text-center text-[13px] font-semibold leading-5 text-[var(--text-secondary)] lg:w-auto lg:text-left lg:text-[16px] lg:text-[var(--text-main)]">
            {copyright}
          </p>

          {/* ==================== DEVELOPED BY ==================== */}
          <div className="flex w-full min-w-0 flex-col items-center gap-3 lg:w-auto lg:flex-row lg:gap-5">

            <div className="flex items-center gap-2">

              {/* MOBILE GREEN DOT */}
              <span className="h-2 w-2 rounded-full bg-[var(--brand-green)] lg:hidden" />

              <span className="text-center text-[14px] font-semibold text-[var(--brand-dark)] lg:text-left lg:text-[16px] lg:text-[var(--text-main)]">
                {developerLabel}
              </span>

            </div>

            {/* ==================== COMPANY LOGOS ==================== */}
            <div className="grid w-full max-w-[350px] grid-cols-2 items-center lg:flex lg:w-auto lg:max-w-none lg:gap-5">

              {/* ==================== AHLYA ==================== */}
              <a
                href="https://ahlyatech.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Ahlya Technologies"
                className="group flex min-w-0 items-center justify-center pr-3 lg:justify-start lg:pr-0"
              >

                <img
                  src={ahlyaLogo}
                  alt="Ahlya Technologies"
                  className="h-[52px] w-full max-w-[145px] object-contain transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.06] sm:h-[60px] lg:h-[94px] lg:w-auto lg:max-w-[310px]"
                />

              </a>

              {/* MOBILE DIVIDER */}
              <div className="flex min-w-0 items-center border-l border-[var(--border-light)] pl-3 lg:border-l-0 lg:pl-0">

                {/* ==================== AJ INFO SOLUTIONS ==================== */}
                <a
                  href="https://ajinfosolutions.net/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="A J Info Solutions"
                  className="group flex min-w-0 items-center gap-2 lg:gap-3"
                >

                  <img
                    src={ajLogo}
                    alt="A J Info Solutions"
                    className="h-[34px] w-auto shrink-0 object-contain transition-all duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.06] lg:h-[44px]"
                  />

                  <span className="min-w-0 text-[12px] font-bold leading-4 text-[var(--brand-dark)] transition-colors duration-300 group-hover:text-[var(--hover-green)] sm:text-[14px] lg:whitespace-nowrap lg:text-[16px]">
                    A J Info Solutions
                  </span>

                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer