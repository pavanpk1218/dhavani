
import React from 'react'

function HoneyBee() {
    return (
        <main className="bg-[var(--bg-main)] text-[var(--text-main)]">

            {/* HERO SECTION */}
            <section className="px-5 py-10 sm:px-8 sm:py-14 lg:px-14">
                <div className="mx-auto grid max-w-[1200px] items-center gap-8 lg:grid-cols-2 lg:gap-12">

                    {/* LEFT CONTENT */}
                    <div>
                        <h1 className="text-4xl font-bold leading-tight text-[var(--brand-dark)] sm:text-5xl lg:text-6xl">
                            Honey Bee Farming
                            <br />
                            &amp; Home Beekeeping
                        </h1>

                        <h2 className="mt-4 text-2xl font-semibold text-[var(--brand-brown)] sm:text-3xl">
                            Grow Your Own Honey at Home
                        </h2>

                        <p className="mt-4 text-base leading-7 text-[var(--text-main)] sm:text-lg">
                            At Dhvani Live, we help people understand, learn and experience
                            honey bee farming in a simple and practical way.
                        </p>

                        <p className="mt-3 text-base leading-7 text-[var(--text-main)] sm:text-lg">
                            Just like terrace gardening, beekeeping can also be done at home.
                            With proper guidance, honey bee boxes can be maintained on
                            terraces, balconies, backyards, gardens and suitable open spaces.
                        </p>

                        <p className="mt-3 text-base leading-7 text-[var(--text-main)] sm:text-lg">
                            Our aim is to help more people understand the importance of honey
                            bees, support natural pollination and experience the satisfaction
                            of producing their own natural honey.
                        </p>
                    </div>

                    {/* RIGHT HERO IMAGE */}
                    <div className="w-full">
                        <img
                            src="/images/honey-bee-farming.jpg"
                            alt="Honey bees working on a honeycomb"
                            className="h-[280px] w-full rounded-2xl object-cover sm:h-[380px] lg:h-[460px]"
                        />
                    </div>

                </div>
            </section>

            {/* TRAINING SECTION */}
            <section className="border-y border-[var(--border-light)] bg-white px-5 py-10 sm:px-8 sm:py-14 lg:px-14">
                <div className="mx-auto max-w-[1200px]">

                    <div className="max-w-[800px]">
                        <h2 className="text-3xl font-bold text-[var(--brand-dark)] sm:text-4xl">
                            Complete Beekeeping Training
                        </h2>

                        <p className="mt-4 text-base leading-7 text-[var(--text-main)] sm:text-lg">
                            We provide practical training and guidance covering the complete
                            honey bee farming process.
                        </p>

                        <p className="mt-3 text-base font-semibold text-[var(--brand-brown)] sm:text-lg">
                            During the training, participants learn about:
                        </p>
                    </div>

                    {/* TRAINING TOPICS */}
                    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[
                            'Different types of honey bees',
                            'Which honey bees are suitable for beekeeping',
                            'How a honey bee colony works',
                            'How to select a suitable location for a bee box',
                            'How to install and maintain bee boxes',
                            'How bees collect nectar and pollen',
                            'How bees produce and store honey',
                            'How and when bees need supplementary feeding',
                            'How to inspect a bee colony safely',
                            'Seasonal maintenance of bee colonies',
                            'Honey extraction methods',
                            'Basic bee health and colony management',
                            'Safety precautions while handling honey bees',
                            'Common problems faced in beekeeping and how to manage them.',
                        ].map((topic, index) => (
                            <div
                                key={index}
                                className="group rounded-[16px] border border-[var(--border-light)] bg-[var(--bg-main)] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--hover-green)] hover:shadow-[0_12px_30px_rgba(17,17,17,0.08)]"
                            >
                                <div className="flex items-start gap-4">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--hover-green)] text-sm font-bold text-white">
                                        {index + 1}
                                    </span>

                                    <p className="pt-1 text-[15px] font-semibold leading-6 text-[var(--text-main)] transition-colors duration-300 group-hover:text-[var(--hover-green)]">
                                        {topic}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

        </main>
    )
}

export default HoneyBee;