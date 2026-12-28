import { Link } from 'react-router-dom'

import {
  FaMapMarkerAlt,
  FaCommentDots,
  FaPhoneAlt,
  FaUsers,
} from 'react-icons/fa'

import aboutImage from '../assets/about.jpg'

function Contact() {
  const addressLines = [
    '320, 1st Floor, 16th Cross',
    'Arvinda Nagara, Mysore',
    'Mysuru, KARNATAKA 570023',
    'India',
  ]

  const contactInformation = [
    {
      icon: <FaCommentDots />,
      title: 'Send a Message',
      content: 'Contact us for any questions or further information.',
      type: 'text',
    },
    {
      icon: <FaPhoneAlt />,
      title: 'Call Us Directly',
      content: '+91 8088447426',
      type: 'phone',
    },
    {
      icon: <FaUsers />,
      title: 'Join Our Team',
      content: 'We welcome you to connect with us.',
      type: 'text',
    },
  ]

  const contactImage = aboutImage

  return (
    <main className="w-full overflow-hidden bg-white text-[#111111]">

      {/* ==================== CONTACT MAIN SECTION ==================== */}
      <section className="mx-auto w-full max-w-[1200px] px-[6%] py-12 sm:py-[65px] lg:pb-20">

        {/* ==================== OFFICE LOCATION ==================== */}
        <div>

          <div className="flex items-center gap-[14px]">

            <FaMapMarkerAlt className="shrink-0 text-[30px] text-[#111111] sm:text-[34px]" />

            <h1 className="text-[27px] font-semibold sm:text-[30px]">
              Office Location
            </h1>

          </div>

          <div className="mb-7 mt-7 h-px w-full bg-[#dddddd]" />

          {/* ==================== ADDRESS ==================== */}
          <div className="text-[19px] leading-[1.8] text-[#666666] sm:text-[22px]">

            {addressLines.map((line) => (
              <p key={line}>
                {line}
              </p>
            ))}

          </div>

          {/* ==================== OPEN IN MAPS ==================== */}
          <a
            href="https://www.google.com/maps/search/?api=1&query=320%2C%201st%20Floor%2C%2016th%20Cross%2C%20Arvinda%20Nagara%2C%20Mysore%2C%20Karnataka%20570023"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-2 text-[16px] font-medium text-[#111111] underline underline-offset-[3px] transition-colors duration-300 hover:text-[#555555] sm:text-[17px]"
          >

            <FaMapMarkerAlt />

            <span>
              Open in Maps
            </span>

          </a>

        </div>

        {/* ==================== CONTACT INFORMATION ==================== */}
        <div className="mt-[45px] grid grid-cols-1">

          {contactInformation.map((item) => (
            <div
              key={item.title}
              className="border-b border-[#dddddd] py-[25px]"
            >

              <h2 className="flex items-center gap-3 text-[22px] font-semibold sm:text-[24px]">

                <span className="text-[22px] text-[#111111]">
                  {item.icon}
                </span>

                <span>
                  {item.title}
                </span>

              </h2>

              {item.type === 'phone' ? (
                <p className="mt-[18px] text-[18px] leading-[1.8] text-[#666666] sm:text-[20px]">

                  <a
                    href="tel:+918088447426"
                    className="text-[#666666] transition-colors duration-300 hover:text-[#111111]"
                  >
                    {item.content}
                  </a>

                </p>
              ) : (
                <p className="mt-[18px] text-[18px] leading-[1.8] text-[#666666] sm:text-[20px]">
                  {item.content}
                </p>
              )}

            </div>
          ))}

        </div>

        {/* ==================== CONTACT FORM SECTION ==================== */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-14">

          {/* ==================== LEFT IMAGE ==================== */}
          <div className="overflow-hidden">

            <img
              src={contactImage}
              alt="Dhvani Live Plants"
              className="h-[320px] w-full object-cover sm:h-[450px] lg:h-full lg:min-h-[760px]"
            />

          </div>

          {/* ==================== RIGHT FORM ==================== */}
          <div>

            <h2 className="text-[32px] font-semibold leading-tight sm:text-[40px]">
              Let's Talk
            </h2>

            <p className="mb-[35px] mt-5 text-[20px] leading-[1.6] text-[#111111] sm:text-[24px]">
              Contact Us For a Quote. Help Or Join The Team!
            </p>

            <form
              onSubmit={(event) => {
                event.preventDefault()

                alert('Form submitted successfully!')

                event.currentTarget.reset()
              }}
            >

              {/* ==================== NAME ==================== */}
              <label
                htmlFor="contact-name"
                className="mb-[10px] mt-[25px] block text-[19px] font-medium sm:text-[22px]"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                required
                placeholder="Your Name"
                className="w-full rounded-[8px] border border-[#dddddd] bg-white p-4 text-[16px] text-[#111111] outline-none transition-all duration-300 placeholder:text-[#888888] focus:border-[#aaaaaa] focus:ring-1 focus:ring-[#aaaaaa] sm:p-5 sm:text-[18px]"
              />

              {/* ==================== EMAIL ==================== */}
              <label
                htmlFor="contact-email"
                className="mb-[10px] mt-[25px] block text-[19px] font-medium sm:text-[22px]"
              >
                Email Address
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="example@gmail.com"
                className="w-full rounded-[8px] border border-[#dddddd] bg-white p-4 text-[16px] text-[#111111] outline-none transition-all duration-300 placeholder:text-[#888888] focus:border-[#aaaaaa] focus:ring-1 focus:ring-[#aaaaaa] sm:p-5 sm:text-[18px]"
              />

              {/* ==================== PREFERENCE ==================== */}
              <label
                htmlFor="contact-preference"
                className="mb-[10px] mt-[25px] block text-[19px] font-medium sm:text-[22px]"
              >
                What You Prefer
              </label>

              <input
                id="contact-preference"
                type="text"
                name="preference"
                placeholder="What You Prefer"
                className="w-full rounded-[8px] border border-[#dddddd] bg-white p-4 text-[16px] text-[#111111] outline-none transition-all duration-300 placeholder:text-[#888888] focus:border-[#aaaaaa] focus:ring-1 focus:ring-[#aaaaaa] sm:p-5 sm:text-[18px]"
              />

              {/* ==================== MESSAGE ==================== */}
              <label
                htmlFor="contact-message"
                className="mb-[10px] mt-[25px] block text-[19px] font-medium sm:text-[22px]"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                placeholder="Write your message"
                className="min-h-[180px] w-full resize-y rounded-[8px] border border-[#dddddd] bg-white p-4 text-[16px] text-[#111111] outline-none transition-all duration-300 placeholder:text-[#888888] focus:border-[#aaaaaa] focus:ring-1 focus:ring-[#aaaaaa] sm:p-5 sm:text-[18px]"
              />

              {/* ==================== SAVE DETAILS ==================== */}
              <label className="my-[25px] flex items-start gap-3 text-[16px] leading-6 text-[#666666] sm:text-[18px]">

                <input
                  type="checkbox"
                  className="mt-1 h-[22px] w-[22px] shrink-0 accent-black"
                />

                <span>
                  Save my name, email, and website in this browser.
                </span>

              </label>

              {/* ==================== SUBMIT ==================== */}
              <button
                type="submit"
                className="inline-flex min-h-[56px] items-center justify-center bg-black px-[45px] text-[17px] font-semibold text-white transition-colors duration-300 hover:bg-[#333333] sm:text-[18px]"
              >
                SUBMIT
              </button>

            </form>

          </div>

        </div>

      </section>

      {/* ==================== NEWSLETTER ==================== */}
      <section className="mt-[65px] bg-[#f7f7f7] px-[5%] py-[55px]">

        <div className="mx-auto w-full max-w-[1200px]">

          <h2 className="mb-[30px] text-[28px] font-semibold leading-tight text-[#111111] sm:text-[34px]">
            Subscribe Newsletter & Get Plant News
          </h2>

          <form
            onSubmit={(event) => {
              event.preventDefault()

              alert('Thank you for subscribing!')

              event.currentTarget.reset()
            }}
            className="flex flex-col gap-4 rounded-[8px] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:p-[22px]"
          >

            <input
              type="email"
              name="newsletterEmail"
              autoComplete="email"
              required
              placeholder="Your Email Address"
              className="min-w-0 flex-1 border-0 bg-transparent p-[15px] text-[17px] text-[#111111] outline-none placeholder:text-[#888888] sm:text-[20px]"
            />

            <button
              type="submit"
              className="min-h-[58px] shrink-0 bg-black px-[30px] text-[16px] font-semibold text-white transition-colors duration-300 hover:bg-[#333333] sm:text-[18px]"
            >
              Subscribe Now
            </button>

          </form>

        </div>

      </section>

    </main>
  )
}

export default Contact