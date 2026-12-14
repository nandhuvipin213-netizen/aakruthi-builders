function Home() {
  const features = [
    {
      number: "01",
      title: "Thoughtful Architecture",
      description:
        "Beautifully designed homes that combine modern architecture with practical everyday living.",
    },
    {
      number: "02",
      title: "Vastu & Natural Light",
      description:
        "Homes planned around natural daylight, cross ventilation and Vastu principles.",
    },
    {
      number: "03",
      title: "Spaces for Everyone",
      description:
        "Comfortable spaces designed to support every generation of your family.",
    },
    {
      number: "04",
      title: "Quality Construction",
      description:
        "A commitment to quality materials, thoughtful planning and reliable construction.",
    },
  ];

  const gallery = [
    {
      image: "/images/about.jpg",
      title: "Courtyard architecture",
      subtitle: "Spaces designed around light and openness.",
    },
    {
      image: "/images/features.jpg",
      title: "Beautiful spaces",
      subtitle: "Modern design for everyday living.",
    },
    {
      image: "/images/pool.jpg",
      title: "Lifestyle amenities",
      subtitle: "A better way to experience home.",
    },
  ];

  const financePartners = [
    "SBI",
    "LIC HFL",
    "AXIS BANK",
    "ICICI BANK",
    "DEUTSCHE BANK",
  ];

  return (
    <main id="top" className="bg-[#f8f7f4] text-[#172437]">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] overflow-hidden">
        <img
          src="/images/home.jpg"
          alt="Aakruthi residential development"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#101b2b]/55" />

        <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-24 md:px-12">
          <div className="max-w-3xl text-white">
            <p className="mb-6 text-sm uppercase tracking-[0.35em] text-[#d8bd83]">
              Aakruthi Group of Companies
            </p>

            <h1 className="text-5xl font-light leading-tight md:text-7xl">
              Homes with
              <br />
              <span className="font-semibold">room for life.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
              Creating thoughtful living spaces that bring together
              architecture, comfort and the little moments that make a house
              feel like home.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/home-view"
                className="bg-[#c5a66d] px-8 py-4 text-sm font-semibold text-[#172437] transition hover:bg-white"
              >
                Explore Our Homes
              </a>

              <a
                href="/contact"
                className="border border-white/70 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#172437]"
              >
                Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="border-b border-[#172437]/10 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4 md:px-12">
          {[
            "Thoughtful Planning",
            "Quality Construction",
            "Modern Architecture",
            "Customer Commitment",
          ].map((item) => (
            <div key={item} className="text-center">
              <p className="text-sm font-medium uppercase tracking-[0.15em] text-[#172437]">
                {item}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT INTRODUCTION */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-2 md:px-12">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#b4935b]">
            Who We Are
          </p>

          <h2 className="text-4xl font-light leading-tight md:text-5xl">
            Building more than homes.
            <span className="font-semibold"> Creating experiences.</span>
          </h2>

          <p className="mt-7 leading-8 text-[#68717c]">
            Aakruthi Group of Companies is committed to creating homes that
            reflect thoughtful design, functionality and quality. Every space
            is planned with attention to detail, bringing together comfort,
            natural light and a sense of belonging.
          </p>

          <p className="mt-5 leading-8 text-[#68717c]">
            Our approach is rooted in understanding how people live and
            creating environments that make everyday life better.
          </p>

          <a
            href="/about"
            className="mt-9 inline-block border-b border-[#b4935b] pb-2 text-sm font-semibold uppercase tracking-widest text-[#172437] transition hover:text-[#b4935b]"
          >
            Discover Aakruthi →
          </a>
        </div>

        <div className="relative">
          <img
            src="/images/about.jpg"
            alt="Aakruthi architectural design"
            className="h-[450px] w-full object-cover"
          />

          <div className="absolute -bottom-5 -left-5 hidden h-32 w-32 border-b-4 border-l-4 border-[#c5a66d] md:block" />
        </div>
      </section>

      {/* PROJECT PORTFOLIO */}
      <section className="bg-[#172437] px-6 py-24 text-white md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#c5a66d]">
                Our Portfolio
              </p>

              <h2 className="text-4xl font-light md:text-5xl">
                Discover the <span className="font-semibold">Aristo</span>{" "}
                collection.
              </h2>
            </div>

            <a
              href="/home-view"
              className="w-fit border-b border-[#c5a66d] pb-2 text-sm uppercase tracking-widest text-[#e2c99a]"
            >
              View All Homes →
            </a>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="relative min-h-[420px] overflow-hidden">
              <img
                src="/images/pool.jpg"
                alt="Aristo residential development"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101b2b] via-transparent to-transparent" />

              <div className="absolute bottom-0 p-8">
                <p className="mb-3 text-xs uppercase tracking-[0.25em] text-[#e2c99a]">
                  Featured Development
                </p>

                <h3 className="text-3xl font-semibold">Aristo Marvel</h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-white/80">
                  Thoughtfully designed residences that bring together
                  contemporary architecture and comfortable living.
                </p>

                <a
                  href="/home-view"
                  className="mt-6 inline-block text-sm font-semibold text-[#e2c99a]"
                >
                  Explore Development →
                </a>
              </div>
            </div>

            <div className="grid gap-8">
              {[
                {
                  name: "Aristo Nova",
                  description: "Contemporary living with thoughtful planning.",
                },
                {
                  name: "Aristo Palms",
                  description: "A comfortable lifestyle with modern amenities.",
                },
                {
                  name: "Aristo Pearl",
                  description: "Designed for elegant everyday living.",
                },
              ].map((project) => (
                <div
                  key={project.name}
                  className="flex flex-col justify-center border-b border-white/20 py-6"
                >
                  <h3 className="text-2xl font-light">{project.name}</h3>

                  <p className="mt-3 text-sm leading-7 text-white/60">
                    {project.description}
                  </p>

                  <a
                    href="/home-view"
                    className="mt-4 text-sm text-[#e2c99a]"
                  >
                    Discover More →
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LEADERSHIP SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#b4935b]">
            The People Behind Aakruthi
          </p>

          <h2 className="text-4xl font-light leading-tight md:text-5xl">
            Leadership with a
            <span className="font-semibold"> vision.</span>
          </h2>

          <p className="mt-7 leading-8 text-[#68717c]">
            Our leadership brings together experience, commitment and a shared
            vision to create meaningful spaces and lasting relationships.
          </p>

          <a
            href="/about"
            className="mt-8 inline-block border-b border-[#b4935b] pb-2 text-sm font-semibold uppercase tracking-widest"
          >
            Meet Our Leadership →
          </a>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section className="bg-[#eeece6] px-6 py-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#b4935b]">
              A Glimpse of Our World
            </p>

            <h2 className="text-4xl font-light md:text-5xl">
              Spaces that inspire.
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {gallery.map((item) => (
              <div key={item.title} className="group">
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <h3 className="mt-6 text-xl font-semibold">{item.title}</h3>

                <p className="mt-2 text-sm leading-7 text-[#68717c]">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-12">
        <div className="mb-14 max-w-3xl">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#b4935b]">
            The Aakruthi Difference
          </p>

          <h2 className="text-4xl font-light leading-tight md:text-5xl">
            The details that make
            <span className="font-semibold"> a difference.</span>
          </h2>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.number}
              className="border-t border-[#c5a66d] pt-7"
            >
              <p className="text-sm text-[#b4935b]">{feature.number}</p>

              <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>

              <p className="mt-4 text-sm leading-7 text-[#68717c]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINANCE PARTNERS */}
      <section className="bg-white px-6 py-20 md:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#b4935b]">
            Home Finance
          </p>

          <h2 className="text-3xl font-light md:text-4xl">
            Making your home journey easier.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#68717c]">
            We work with leading financial institutions to help make your
            home-buying journey more convenient.
          </p>

          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-5">
            {financePartners.map((partner) => (
              <div
                key={partner}
                className="flex min-h-20 items-center justify-center border border-[#172437]/10 px-4"
              >
                <span className="text-sm font-semibold tracking-wider text-[#172437]">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section className="bg-[#eeece6] px-6 py-24 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#b4935b]">
              Let's Connect
            </p>

            <h2 className="text-4xl font-light leading-tight md:text-5xl">
              Your next chapter
              <span className="font-semibold"> starts here.</span>
            </h2>

            <p className="mt-7 max-w-lg leading-8 text-[#68717c]">
              Have a question or looking for your dream home? Our team would
              love to hear from you. Get in touch and let's begin a
              conversation.
            </p>

            <a
              href="/contact"
              className="mt-9 inline-block bg-[#172437] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#b4935b]"
            >
              Make an Enquiry →
            </a>
          </div>

          <div className="border border-[#172437]/10 bg-white p-8 md:p-12">
            <h3 className="text-2xl font-semibold">Get in touch</h3>

            <p className="mt-4 text-sm leading-7 text-[#68717c]">
              Connect with our team for project details, site visits and
              enquiries.
            </p>

            <a
              href="/contact"
              className="mt-8 inline-block border-b border-[#b4935b] pb-2 text-sm font-semibold uppercase tracking-widest"
            >
              Contact Aakruthi →
            </a>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-[#172437] px-6 py-20 text-center text-white md:px-12">
        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-[#c5a66d]">
          Aakruthi Group of Companies
        </p>

        <h2 className="text-4xl font-light md:text-5xl">
          Come see it for yourself.
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/60">
          Discover thoughtfully designed homes and find a space that feels
          right for you.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="/contact"
            className="bg-[#c5a66d] px-8 py-4 text-sm font-semibold text-[#172437] transition hover:bg-white"
          >
            Enquire Now
          </a>

          <a
            href="/home-view"
            className="border border-white/50 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#172437]"
          >
            Explore Homes
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#101b2b] px-6 pb-8 pt-16 text-white md:px-12">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
          {/* COMPANY */}
          <div>
            <img
              src="/images/logo.jpg"
              alt="Aakruthi Group of Companies"
              className="mb-6 h-16 w-auto object-contain"
            />

            <p className="max-w-sm text-sm leading-7 text-white/60">
              Aakruthi Group of Companies is dedicated to creating thoughtfully
              designed homes that bring together quality, comfort and
              meaningful living.
            </p>

            <p className="mt-7 text-xs uppercase tracking-widest text-[#c5a66d]">
              Enriching Humanity
            </p>
          </div>

          {/* EXPLORE */}
          <div>
            <h3 className="mb-7 text-sm font-semibold uppercase tracking-[0.2em]">
              Explore
            </h3>

            <div className="flex flex-col gap-4 text-sm text-white/60">
              <a href="/" className="transition hover:text-[#c5a66d]">
                Home
              </a>

              <a href="/about" className="transition hover:text-[#c5a66d]">
                About Us
              </a>

              <a href="/features" className="transition hover:text-[#c5a66d]">
                Features
              </a>

              <a
                href="/home-view"
                className="transition hover:text-[#c5a66d]"
              >
                Home Views
              </a>

              <a href="/contact" className="transition hover:text-[#c5a66d]">
                Contact
              </a>
            </div>
          </div>

          {/* OFFICE */}
          <div>
            <h3 className="mb-7 text-sm font-semibold uppercase tracking-[0.2em]">
              Bengaluru Office
            </h3>

            <p className="text-sm leading-8 text-white/60">
              10th Cross Road,
              <br />
              Neeladri Layout,
              <br />
              Electronic City Phase 1,
              <br />
              Hosur Road,
              <br />
              Bengaluru – 560100.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Neeladri+Layout+Electronic+City+Phase+1+Bengaluru"
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-block text-sm text-[#c5a66d] hover:text-white"
            >
              View on Google Maps →
            </a>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div className="mx-auto mt-16 flex max-w-7xl flex-col justify-between gap-5 border-t border-white/10 pt-7 text-xs text-white/40 md:flex-row">
          <p>
            © 2026 Aakruthi Group of Companies. All rights reserved.
          </p>

          <a
            href="#top"
            className="transition hover:text-[#c5a66d]"
          >
            Back to Top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}

export default Home;