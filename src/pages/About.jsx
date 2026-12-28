import { Link } from 'react-router-dom'

import {
  FaSeedling,
  FaLeaf,
  FaTint,
  FaSun,
  FaCheck,
  FaBookOpen,
  FaHandshake,
  FaChartLine,
  FaUsers,
  FaUtensils,
  FaUniversity,
  FaHeart,
  FaStore,
  FaGift,
  FaCalendarAlt,
} from 'react-icons/fa'

import { GiBee } from 'react-icons/gi'

import aboutImage from '../assets/about.jpg'

function About() {
  const heroTitle = 'About Dhvani Live'

  const heroSubtitle =
    'Fresh food, meaningful growing experiences and a practical connection with nature.'

  const brandTagline = 'A Voice Towards Nature'

  const heroDescription =
    'Dhvani Live was created to help people reconnect with nature through fresh food, hands-on growing experiences and naturally sourced products. Our work begins with a simple idea: better everyday choices become easier when they are fresh, practical and close to home.'

  const heroImages = [
    {
      src: aboutImage,
      alt: 'Dhvani Live Nature',
      type: 'main',
    },
    {
      src: aboutImage,
      alt: 'Plantation Activity',
      type: 'small',
    },
    {
      src: aboutImage,
      alt: 'Growing Plants',
      type: 'small',
    },
  ]

  const heroFeatures = [
    {
      icon: <FaSeedling />,
      title: 'Fresh Soil Mix',
    },
    {
      icon: <FaLeaf />,
      title: 'Growing Experiences',
    },
    {
      icon: <FaTint />,
      title: 'Proper Watering',
    },
    {
      icon: <FaSun />,
      title: 'Light & Nutrients',
    },
  ]

  const storyItems = [
    'We grow microgreens for families who want freshness and variety in regular meals.',
    'We create plantation kits that help children and adults experience the complete journey from seed to plant.',
    'We offer pure and unfiltered honey and help new beekeepers begin with training, suitable colonies and practical equipment.',
  ]

  const beekeepingParagraphs = [
    'For the past four years, Dhvani Live has been learning, practising and sharing beekeeping with people who want to support pollinators and understand bees more closely.',
    'Our approach is practical and gradual: begin with the right knowledge, choose a suitable colony, prepare the location and continue learning through every season.',
  ]

  const fssaiDescription =
    'We are proud to be Mysuru’s first FSSAI-certified microgreens grower. This certification reflects our commitment to food safety, hygiene, responsible handling and consistent practices across growing, harvesting and packing.'

  const certificationBenefits = [
    'A food business registered within India’s recognised food-safety system',
    'Greater attention to hygiene during growing, harvesting and packing',
    'Clear product labelling and traceability practices',
    'Responsible handling and storage guidance',
    'A stronger foundation for retail, restaurant and institutional supply',
  ]

  const commitments = [
    {
      icon: <FaSeedling />,
      title: 'Freshness',
      description:
        'We plan growing cycles carefully and harvest microgreens at the stage where flavour, colour and texture are at their best.',
    },
    {
      icon: <FaCheck />,
      title: 'Transparency',
      description:
        'We give customers clear information about varieties, storage, washing and best-use periods.',
    },
    {
      icon: <FaBookOpen />,
      title: 'Learning',
      description:
        'We make nature easier to understand through practical plantation activities and useful educational content.',
    },
    {
      icon: <FaHandshake />,
      title: 'Local Relationships',
      description:
        'We work directly with households, schools, cafés, wellness communities, retailers and event organisers.',
    },
    {
      icon: <FaChartLine />,
      title: 'Continuous Improvement',
      description:
        'We keep improving our growing, packing and customer-support practices as the business develops.',
    },
  ]

  const audiences = [
    {
      icon: <FaUsers />,
      title: 'Families & Individual Customers',
    },
    {
      icon: <GiBee />,
      title: 'New & Urban Beekeepers',
    },
    {
      icon: <FaUtensils />,
      title: 'Restaurants, Cafés & Chefs',
    },
    {
      icon: <FaUniversity />,
      title: 'Schools, Colleges & Activity Centres',
    },
    {
      icon: <FaHeart />,
      title: 'Nutrition, Fitness & Wellness Communities',
    },
    {
      icon: <FaStore />,
      title: 'Organic Stores & Local Retailers',
    },
    {
      icon: <FaGift />,
      title: 'Corporate Gifting & Employee Engagement Programmes',
    },
    {
      icon: <FaCalendarAlt />,
      title: 'Event Planners & Community Organisations',
    },
  ]

  const collaborationDescription =
    'If you are looking for regular microgreen supply, educational plantation activities, beekeeping training, bee colonies, equipment, event gifts or collaborative environmental programmes, speak with Dhvani Live.'

  const collaborationSupport =
    'We can discuss suitability, quantities, schedules, packaging and delivery based on your requirement.'

  return (
    <main className="w-full bg-[#F7F7F3] text-[#111111]">

      
      {/* ==================== HERO ==================== */}
      <section
        id="about"
        className="bg-white py-10 sm:py-14 lg:py-[65px]"
      >

        <div className="mx-auto grid w-[90%] max-w-[1180px] grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-[42px]">

          {/* ==================== IMAGE GALLERY ==================== */}
          <div className="grid grid-cols-2 gap-[6px] overflow-hidden">

            {heroImages.map((image) => (
              <div
                key={image.alt}
                className={
                  image.type === 'main'
                    ? 'col-span-2 overflow-hidden'
                    : 'overflow-hidden'
                }
              >

                <img
                  src={image.src}
                  alt={image.alt}
                  className={
                    image.type === 'main'
                      ? 'h-[240px] w-full object-cover transition-transform duration-500 hover:scale-[1.02] sm:h-[280px] lg:h-[310px]'
                      : 'h-[150px] w-full object-cover transition-transform duration-500 hover:scale-[1.03] sm:h-[165px]'
                  }
                />

              </div>
            ))}

          </div>

          {/* ==================== HERO CONTENT ==================== */}
          <div>

            

            <h1 className="text-[34px] font-medium leading-[1.1] text-[#111111] sm:text-[38px] lg:text-[43px]">
              {heroTitle}
            </h1>

            <p className="mt-[18px] text-[14px] font-medium leading-[1.7] text-[#444c48] sm:text-[15px]">
              {heroSubtitle}
            </p>

            <h2 className="mt-5 text-[22px] font-medium text-[#111111]">
              {brandTagline}
            </h2>

            <p className="mt-3 max-w-[620px] text-[13px] leading-[1.7] text-[#666f6b]">
              {heroDescription}
            </p>

            {/* ==================== FEATURES ==================== */}
            <div className="my-[25px] grid grid-cols-1 gap-x-[30px] gap-y-[15px] sm:grid-cols-2">

              {heroFeatures.map((feature) => (
                <div
                  key={feature.title}
                  className="flex items-center gap-[11px]"
                >

                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#e2f1ed] text-[18px] text-[#07866e]">
                    {feature.icon}
                  </span>

                  <span className="text-[13px] font-medium leading-[1.35] text-[#111111]">
                    {feature.title}
                  </span>

                </div>
              ))}

            </div>

            <a
              href="#story"
              className="inline-flex items-center justify-center border border-[#222222] px-[22px] py-[10px] text-[12px] font-medium text-[#111111] transition-all duration-300 hover:border-[#07866e] hover:bg-[#07866e] hover:text-white"
            >
              View Details
            </a>

          </div>

        </div>

      </section>

      {/* ==================== OUR STORY ==================== */}
      <section
        id="story"
        className="bg-[#2d4540] py-[55px] text-white sm:py-[65px]"
      >

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="mb-[25px] text-[30px] font-medium">
            Our Story
          </h2>

          <div className="grid gap-[14px]">

            {storyItems.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-[13px] leading-6 sm:items-center"
              >

                <span className="flex h-[23px] min-w-[23px] items-center justify-center rounded-full bg-[#078d74] text-[10px] text-white">
                  <FaCheck />
                </span>

                <span className="text-white/95">
                  {item}
                </span>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== FOUR YEARS ==================== */}
      <section className="bg-white py-[55px] sm:py-[70px]">

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="mb-[35px] text-center text-[28px] font-medium leading-tight text-[#111111] sm:text-[30px]">
            Four Years Of Small Steps Towards Nature
          </h2>

          <div className="mx-auto max-w-[850px]">

            {beekeepingParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mb-5 text-[13px] leading-[1.7] text-[#626b67] last:mb-0 sm:text-[14px]"
              >
                {paragraph}
              </p>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== FSSAI ==================== */}
      <section
        id="fssai"
        className="bg-[#2d4540] py-[55px] text-white sm:py-[65px]"
      >

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="max-w-[850px] text-[28px] font-medium leading-[1.2] sm:text-[30px]">
            Mysuru’s First FSSAI-Certified Microgreens Grower
          </h2>

          <p className="mt-6 max-w-[850px] text-[16px] leading-[1.7] text-white/90 sm:text-[18px]">
            {fssaiDescription}
          </p>

          <p className="mt-5 max-w-[850px] text-[15px] leading-[1.7] text-white/80 sm:text-[17px]">
            Display the FSSAI logo and the licence number exactly as shown
            on the official certificate. The licence number must not be
            shortened, reformatted or recreated from memory.
          </p>

        </div>

      </section>

      {/* ==================== CERTIFICATION MEANING ==================== */}
      <section className="bg-white py-[55px] sm:py-[70px]">

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="mb-[35px] text-center text-[28px] font-medium leading-tight text-[#111111] sm:text-[30px]">
            What Our Certification Means to Customers
          </h2>

          <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-x-[30px] gap-y-[15px] sm:grid-cols-2">

            {certificationBenefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-[11px]"
              >

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] bg-[#e2f1ed] text-[14px] text-[#07866e]">
                  <FaCheck />
                </span>

                <span className="pt-1 text-[13px] leading-[1.6] text-[#111111]">
                  {benefit}
                </span>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== COMMITMENTS ==================== */}
      <section
        id="commitments"
        className="bg-[#f6f7f6] py-[55px] sm:py-[70px]"
      >

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="mb-[35px] text-center text-[28px] font-medium text-[#111111] sm:text-[30px]">
            Our Commitments
          </h2>

          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

            {commitments.map((commitment) => (
              <div
                key={commitment.title}
                className="group min-h-[210px] bg-white px-[18px] py-[25px] text-center shadow-[0_7px_25px_rgba(0,0,0,0.05)] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)]"
              >

                <span className="mx-auto mb-[15px] flex h-12 w-12 items-center justify-center rounded-full bg-[#e2f1ed] text-[20px] text-[#07866e]">
                  {commitment.icon}
                </span>

                <h3 className="mb-[10px] text-[18px] font-medium text-[#111111]">
                  {commitment.title}
                </h3>

                <p className="text-[12px] leading-[1.7] text-[#66706c]">
                  {commitment.description}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== WHO WE SERVE ==================== */}
      <section
        id="serve"
        className="bg-[#F7F7F3] py-[55px] sm:py-[70px]"
      >

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="mb-[35px] text-center text-[28px] font-medium text-[#111111] sm:text-[30px]">
            Who We Serve
          </h2>

          <div className="grid grid-cols-1 gap-[17px] sm:grid-cols-2 lg:grid-cols-4">

            {audiences.map((audience) => (
              <div
                key={audience.title}
                className="group bg-white px-5 py-[25px] text-center transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_10px_25px_rgba(0,0,0,0.08)]"
              >

                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#e2f1ed] text-[21px] text-[#07866e] transition-transform duration-300 group-hover:scale-110">
                  {audience.icon}
                </div>

                <h3 className="text-[16px] font-medium leading-6 text-[#111111]">
                  {audience.title}
                </h3>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* ==================== COLLABORATION ==================== */}
      <section
        className="relative bg-cover bg-center py-[55px] text-center text-white sm:py-[70px]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(24,61,52,0.92), rgba(24,61,52,0.92)), url('/about.jpeg')",
        }}
      >

        <div className="mx-auto w-[90%] max-w-[1180px]">

          <h2 className="text-[30px] font-medium leading-tight sm:text-[34px]">
            Collaboration Invitation
          </h2>

          <p className="mx-auto mt-[15px] max-w-[760px] text-[13px] leading-[1.7] text-white/95">
            {collaborationDescription}
          </p>

          <p className="mx-auto mt-4 max-w-[760px] text-[13px] leading-[1.7] text-white/90">
            {collaborationSupport}
          </p>

          <Link
            to="/contact"
            className="mt-[25px] inline-flex border border-white bg-white px-[22px] py-[10px] text-[12px] font-medium text-[#173b32] transition-all duration-300 hover:bg-[#07866e] hover:text-white"
          >
            Collaborate with Dhvani Live
          </Link>

          <p className="mt-[15px] text-[13px] text-white/90">
            Tell us what you need and when you need it.
          </p>

        </div>

      </section>

      {/* ==================== NEWSLETTER ==================== */}
      <section className="bg-[#f5f5f5] py-12">

        <div className="mx-auto grid w-[90%] max-w-[1180px] grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-[50px]">

          <div>

            <h2 className="text-[28px] font-medium leading-[1.2] text-[#111111] sm:text-[31px]">
              Subscribe Newsletter &
              <br className="hidden sm:block" />
              Get Nature Updates
            </h2>

          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault()
              alert('Thank you for subscribing to Dhvani Live!')
              event.currentTarget.reset()
            }}
            className="flex w-full overflow-hidden rounded-[4px] bg-white"
          >

            <input
              type="email"
              required
              placeholder="Your Email Address"
              className="min-w-0 flex-1 border-none bg-white px-[14px] py-[14px] text-[12px] text-[#111111] outline-none placeholder:text-[#777777]"
            />

            <button
              type="submit"
              className="shrink-0 border-none bg-[#050505] px-4 text-[11px] text-white transition-colors duration-300 hover:bg-[#07866e] sm:px-5"
            >
              Subscribe Now
            </button>

          </form>

        </div>

      </section>

    </main>
  )
}

export default About