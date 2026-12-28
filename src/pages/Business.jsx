import {
  FaStore,
  FaGraduationCap,
  FaGift,
  FaAddressCard,
  FaPhoneAlt,
  FaSeedling,
  FaCalculator,
  FaCalendarCheck,
  FaMapMarkerAlt,
  FaBoxOpen,
  FaHistory,
  FaWhatsapp,
} from 'react-icons/fa'
import aboutImage from '../assets/about.jpg'
function Business() {
  const businessImage = aboutImage
  
  const heroTitle = 'Grow with Dhvani Live'

  const heroDescription =
    'Dhvani Live works with customers and organisations that value freshness, nature-based learning and meaningful local products. Tell us what you need, and we will discuss the right varieties, quantities, schedules and presentation.'

  const offerings = [
    {
      icon: <FaStore />,
      image: businessImage,
      title: 'Retail and Wellness Partners',
      description:
        'Organic stores, local retailers, nutrition communities and wellness centres can enquire about labelled packs, supply schedules and customer education material.',
    },
    {
      icon: <FaGraduationCap />,
      image: businessImage,
      title: 'Schools and Activity Centres',
      description:
        'The Dhvani Plantation Kit supports practical learning about germination, plant care and environmental responsibility. Programmes can be planned for classrooms, clubs, camps and special activity days.',
    },
    {
      icon: <FaGift />,
      image: businessImage,
      title: 'Corporate and Event Gifting',
      description:
        'Plantation Kits and honey packs offer useful alternatives to conventional gifts. They can be planned for employee engagement, return gifts, celebrations, environmental campaigns and customer appreciation.',
    },
  ]

  const processSteps = [
    'Share your requirement, quantity, date and location.',
    'Discuss suitable products, varieties and packaging.',
    'Confirm growing or preparation lead time.',
    'Approve the quantity, schedule and commercial terms.',
    'Receive updates and coordinated delivery support.',
  ]

  const enquiryInformation = [
    {
      icon: <FaAddressCard />,
      text: 'Customer or organisation name',
    },
    {
      icon: <FaPhoneAlt />,
      text: 'Phone and email',
    },
    {
      icon: <FaSeedling />,
      text: 'Product or service required',
    },
    {
      icon: <FaCalculator />,
      text: 'Quantity',
    },
    {
      icon: <FaCalendarCheck />,
      text: 'Required date',
    },
    {
      icon: <FaMapMarkerAlt />,
      text: 'Delivery location',
    },
    {
      icon: <FaBoxOpen />,
      text: 'Packaging or customisation request',
    },
    {
      icon: <FaHistory />,
      text: 'Recurring or one-time requirement',
    },
  ]

  const ctaDescription =
    'Whether you need a weekly microgreen supply, an educational growing activity or a meaningful gift, Dhvani Live is ready to discuss a practical solution.'

  return (
    <main className="w-full overflow-hidden bg-[#fcfdfe] text-[#212121]">

      {/* ==================== HERO ==================== */}
      <section
        id="about"
        className="relative flex min-h-[80vh] w-full items-center justify-center overflow-hidden bg-cover bg-center px-5 py-16 text-center text-white"
        style={{
          backgroundImage: `linear-gradient(
            135deg,
            rgba(27, 94, 32, 0.90),
            rgba(76, 175, 80, 0.65)
          ), url(${businessImage})`,
        }}
      >

        <div className="relative z-10 mx-auto w-full max-w-[1000px]">

          <h1 className="text-[40px] font-semibold leading-[1.15] tracking-[-1px] text-white drop-shadow-lg sm:text-[50px] lg:text-[64px]">
            {heroTitle}
          </h1>

          <p className="mx-auto mt-6 max-w-[850px] text-[17px] font-normal leading-[1.8] text-white/95 drop-shadow-md sm:text-[19px] lg:text-[21px]">
            {heroDescription}
          </p>

          <a
            href="#enquiry"
            className="mt-9 inline-flex min-h-[54px] items-center justify-center rounded-full border-2 border-transparent bg-white px-8 text-[15px] font-semibold text-[#2e7d32] shadow-[0_10px_25px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-[1.04] hover:border-white hover:bg-transparent hover:text-white sm:px-10 sm:text-[16px]"
          >
            Start a Business Enquiry
          </a>

        </div>

        <div className="pointer-events-none absolute bottom-0 left-0 h-[60px] w-full bg-gradient-to-t from-[#fcfdfe] to-transparent" />

      </section>

      {/* ==================== PREMIUM OFFERINGS ==================== */}
      <section
        id="offerings"
        className="bg-[#fcfdfe]"
      >

        <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:py-20">

          <div className="mb-12 text-center sm:mb-[60px]">

            <h2 className="text-[34px] font-semibold leading-tight text-[#1b5e20] sm:text-[40px] lg:text-[45px]">
              Our Premium Offerings
            </h2>

            <div className="mx-auto mt-[15px] h-[5px] w-[90px] rounded-full bg-gradient-to-r from-[#2e7d32] to-[#81c784]" />

          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-10 xl:grid-cols-3">

            {offerings.map((offering) => (
              <div
                key={offering.title}
                className="group flex flex-col overflow-hidden rounded-[24px] border border-[rgba(46,125,50,0.08)] bg-white shadow-[0_15px_35px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-3 hover:shadow-[0_25px_50px_rgba(46,125,50,0.12)]"
              >

                <div className="overflow-hidden">

                  <img
                    src={offering.image}
                    alt={offering.title}
                    className="h-[220px] w-full object-cover transition-transform duration-500 group-hover:scale-[1.06] sm:h-[250px]"
                  />

                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-[35px]">

                  <h3 className="flex items-start gap-3 text-[22px] font-semibold leading-tight text-[#2e7d32] sm:text-[25px]">

                    <span className="mt-0.5 shrink-0 text-[22px]">
                      {offering.icon}
                    </span>

                    <span>
                      {offering.title}
                    </span>

                  </h3>

                  <p className="mt-[18px] text-[15px] leading-[1.7] text-[#555555] sm:text-[16px]">
                    {offering.description}
                  </p>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== COLLABORATION PROCESS ==================== */}
      <section
        id="process"
        className="mx-4 my-10 rounded-[30px] bg-[#e8f5e9] px-5 py-16 shadow-[inset_0_0_20px_rgba(0,0,0,0.02)] sm:mx-5 sm:rounded-[40px] sm:py-[90px]"
      >

        <div className="mx-auto w-full max-w-[1200px]">

          <div className="mb-12 text-center sm:mb-[60px]">

            <h2 className="text-[34px] font-semibold leading-tight text-[#1b5e20] sm:text-[40px] lg:text-[45px]">
              Collaboration Process
            </h2>

            <div className="mx-auto mt-[15px] h-[5px] w-[90px] rounded-full bg-gradient-to-r from-[#2e7d32] to-[#81c784]" />

          </div>

          <div className="relative mx-auto max-w-[850px] pl-10 sm:pl-[50px]">

            <div className="absolute left-[10px] top-[10px] h-[85%] w-[3px] rounded-full bg-gradient-to-b from-[#4caf50] to-[#81c784] sm:left-[20px]" />

            {processSteps.map((step, index) => (
              <div
                key={step}
                className="relative mb-10 pb-[10px] transition-transform duration-300 last:mb-0 hover:translate-x-[10px]"
              >

                <div className="absolute -left-[40px] top-1 z-10 h-6 w-6 rounded-full border-[5px] border-white bg-gradient-to-br from-[#2e7d32] to-[#4caf50] shadow-[0_4px_10px_rgba(0,0,0,0.1)] sm:-left-[43px]" />

                <h3 className="text-[18px] font-semibold leading-[1.5] text-[#1b5e20] sm:text-[21px]">
                  {index + 1}. {step}
                </h3>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== BUSINESS ENQUIRY ==================== */}
      <section
        id="enquiry"
        className="bg-[#fcfdfe]"
      >

        <div className="mx-auto w-full max-w-[1200px] px-5 py-16 sm:py-20">

          <div className="text-center">

            <h2 className="text-[34px] font-semibold leading-tight text-[#1b5e20] sm:text-[40px] lg:text-[45px]">
              Business Enquiry
            </h2>

            <div className="mx-auto mt-[15px] h-[5px] w-[90px] rounded-full bg-gradient-to-r from-[#2e7d32] to-[#81c784]" />

          </div>

          {/* ==================== ENQUIRY WRAPPER ==================== */}
          <div className="mt-10 grid grid-cols-1 gap-10 rounded-[24px] border border-[rgba(46,125,50,0.08)] bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.04)] sm:p-8 lg:grid-cols-2 lg:gap-[50px] lg:rounded-[30px] lg:p-[50px]">

            {/* ==================== ENQUIRY INFORMATION ==================== */}
            <div>

              <h3 className="mb-6 text-[25px] font-semibold leading-tight text-[#2e7d32] sm:text-[29px]">
                Enquiry Information to Collect
              </h3>

              <div>

                {enquiryInformation.map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-[18px] border-b border-black/5 py-[14px] text-[15px] font-medium text-[#444444] sm:text-[16px]"
                  >

                    <span className="flex w-6 shrink-0 justify-center text-[18px] text-[#4caf50]">
                      {item.icon}
                    </span>

                    <span>
                      {item.text}
                    </span>

                  </div>
                ))}

              </div>

            </div>

            {/* ==================== ENQUIRY FORM ==================== */}
            <div>

              <form
                onSubmit={(event) => {
                  event.preventDefault()

                  alert(
                    'Thank you for your enquiry! Dhvani Live will get back to you soon.'
                  )

                  event.currentTarget.reset()
                }}
              >

                <div className="flex flex-col gap-[18px]">

                  <input
                    type="text"
                    required
                    placeholder="Customer or Organisation Name"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="tel"
                    required
                    placeholder="Phone Number"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Product or Service Required"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Quantity"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="date"
                    required
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#444444] outline-none transition-all duration-300 focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="text"
                    required
                    placeholder="Delivery Location"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <input
                    type="text"
                    placeholder="Packaging or Customisation Request"
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#212121] outline-none transition-all duration-300 placeholder:text-[#777777] focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  />

                  <select
                    required
                    defaultValue=""
                    className="w-full rounded-[12px] border-[1.5px] border-[#e0e0e0] bg-[#fafafa] px-[18px] py-[14px] text-[15px] text-[#444444] outline-none transition-all duration-300 focus:border-[#2e7d32] focus:bg-white focus:shadow-[0_0_12px_rgba(46,125,50,0.15)] sm:text-[16px]"
                  >

                    <option
                      value=""
                      disabled
                    >
                      Recurring or one-time requirement
                    </option>

                    <option value="recurring">
                      Recurring Requirement
                    </option>

                    <option value="one-time">
                      One-time Requirement
                    </option>

                  </select>

                  <button
                    type="submit"
                    className="flex min-h-[54px] w-full items-center justify-center rounded-[12px] bg-gradient-to-br from-[#2e7d32] to-[#1b5e20] px-5 py-4 text-[16px] font-semibold text-white shadow-[0_8px_20px_rgba(46,125,50,0.2)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(46,125,50,0.3)] sm:text-[17px]"
                  >
                    Submit Enquiry
                  </button>

                </div>

              </form>

            </div>

          </div>

          {/* ==================== CALL TO ACTION ==================== */}
          <div className="relative mt-16 overflow-hidden rounded-[24px] bg-gradient-to-br from-[#1b5e20] to-[#2e7d32] px-5 py-12 text-center text-white shadow-[0_15px_40px_rgba(27,94,32,0.25)] sm:mt-20 sm:rounded-[30px] sm:px-10 sm:py-[70px]">

            <div className="relative z-10">

              <h2 className="text-[30px] font-semibold leading-tight text-white sm:text-[36px] lg:text-[40px]">
                Let Us Plan Something Fresh Together
              </h2>

              <p className="mx-auto mt-5 max-w-[800px] text-[16px] font-normal leading-[1.8] text-white/95 sm:text-[18px] lg:text-[19px]">
                {ctaDescription}
              </p>

              <a
                href="https://wa.me"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex min-h-[56px] items-center justify-center gap-3 rounded-full bg-white px-7 text-[16px] font-semibold text-[#2e7d32] shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#e8f5e9] hover:shadow-[0_15px_35px_rgba(0,0,0,0.2)] sm:px-11 sm:text-[17px]"
              >

                <FaWhatsapp className="text-[22px]" />

                <span>
                  Start a Business Enquiry
                </span>

              </a>

              <p className="mt-6 text-[14px] italic text-white/80 sm:text-[15px]">
                Share your requirement on WhatsApp or through the contact form.
              </p>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Business