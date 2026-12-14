
function Home() {
  // const developments = [
  //   {
  //     number: "01",
  //     name: "Aristo Nova",
  //     location: "Electronic City Vicinity",
  //     description:
  //       "Contemporary Vastu-led apartments engineered for generous natural daylight, cross-ventilation, and zero-dead-space everyday living.",
  //   },
  //   {
  //     number: "02",
  //     name: "Aristo Palm",
  //     location: "Nature Inspired",
  //     description:
  //       "A beautiful blend of modern architecture, greenery and peaceful surroundings.",
  //   },
  //   {
  //     number: "03",
  //     name: "Aristo Pearl",
  //     location: "Luxury Residences",
  //     description:
  //       "Thoughtfully designed homes with exceptional spaces for every generation.",
  //   },
  // ];

  const features = [
    {
      number: "01",
      title: "Courtyard First Master Planning",
      description:
        "A central courtyard brings natural light, greenery and community living together.",
    },
    {
      number: "02",
      title: "Vastu, Daylight & Cross-Ventilation",
      description:
        "Homes designed to welcome natural sunlight and fresh air throughout the day.",
    },
    {
      number: "03",
      title: "Thoughtful Spaces for Every Generation",
      description:
        "Well-planned spaces that create comfort and convenience for every family member.",
    },
    {
      number: "04",
      title: "Transparent Legal & Finance Support",
      description:
        "Complete guidance and assistance throughout your home-buying journey.",
    },
  ];

  const gallery = [
    {
      image:
        "/images/about.jpg",
      title: "Courtyard architecture · Daylight",
    },
    {
      image:
        "/images/features.jpg",
      title: "Beautiful spaces · Modern living",
    },
  ];
  return (
    <main className="bg-transparent text-[#172437]">

      {/* HERO SECTION */}
      <section className="relative min-h-[580px] flex items-center overflow-hidden">
        <img
          src="/images/home.jpg"
          alt="Luxury residential architecture"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#101e30]/95 via-[#101e30]/70 to-[#101e30]/20" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 py-20">
          <div className="max-w-2xl">
            <p className="text-[#d5b45b] uppercase tracking-[4px] text-xs mb-5">
              Aakruthi presents · Signature living
            </p>

            <h1 className="font-serif text-5xl md:text-7xl leading-[1.12] text-white">
              Courtyard homes crafted in
              <span className="block italic text-[#d5b45b]">
                Electronic City.
              </span>
            </h1>

            <p className="text-gray-200 mt-6 max-w-lg leading-7 text-sm md:text-base">
              Thoughtfully planned residences where architecture,
              natural light, lush landscapes and meaningful community
              living come together in harmony.
            </p>

            <div className="flex flex-wrap gap-4 mt-7 h-2">
              <a
                href="#developments"
                className="bg-[#c5a34e] text-[#142236] px-7 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#dfc477] transition"
              >
                Explore developments →
              </a>

              <a
                href="#gallery"
                className="border border-white/50 text-white px-7 py-3.5 text-xs font-semibold uppercase tracking-wider hover:bg-white hover:text-[#142236] transition"
              >
                Discover the place →
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="absolute bottom-0 left-0 right-0 bg-[#f7f4ec] text-black grid grid-cols-2 md:grid-cols-4 px-6 md:px-12 py-5 gap-4 ">
        <div>
            <p>Residential Portfolio</p>
            <p>4+ Aristo Enclaves</p>
        </div>
        <div>
            <p>Architectural Ethos</p>
            <p>100% Vastu-Compliant</p>
        </div>
        <div>
          <p>Prime Corridor</p>
          <p>Electronic City Phase 1</p>
        </div>

        <div>
          <p>Approved Lenders</p>
          <p>6+ Banking Partners</p>
        </div>
      </div>

      {/* ARISTO PORTFOLIO */}
    <section id="developments" className="bg-[#fefdf8] font-['Segoe_UI',system-ui,sans-serif]">
      <div className="max-w-[1245px] mx-auto px-5 sm:px-8 pt-[25px] pb-5">
        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-[30px]">
          <div>
            <p className="text-[11.5px] leading-4 font-bold uppercase tracking-[1.6px] text-[#73571a]">
              The Aristo Portfolio
            </p>
            <h2 className="mt-1.5 font-[Georgia,serif] text-[#172232] text-4xl md:text-5xl lg:text-[64px] leading-none tracking-[-0.04em]">
              Signature developments
            </h2>
          </div>

          <a
            href="/about"
            className="self-start sm:self-auto text-[15px] font-bold text-[#172232] hover:text-[#73571a] transition-colors"
          >
            About the builder →
          </a>
        </div>

        {/* FEATURED CARD */}
        <article className="grid lg:grid-cols-[1.35fr_1fr] lg:h-[362px] bg-[#172232] border border-[#2a364a]">
          {/* Image with navy strip above and below */}
          <div className="h-[260px] sm:h-[360px] lg:h-full min-h-0 py-3">
            <img
              src="/images/pool.jpg"
              alt="Aristo Marvel courtyard with pool, gardens and play area"
              className="block w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center items-center px-6 py-9 lg:px-[52px] lg:py-0">
            <p className="text-[11.5px] leading-4 font-bold uppercase tracking-[1.5px] text-[#edd196]">
              Neeladri Layout · Electronic City Phase 1
            </p>

            <h3 className="mt-3 font-[Georgia,serif] text-4xl md:text-[54px] leading-[1.1] text-[#fefdf8]">
              Aristo Marvel
            </h3>

            <p className="mt-3 text-[13px] leading-5 font-bold tracking-[0.3px] text-[#dde1ee]">
              2 &amp; 3 BHK · Six storeys and rooftop deck
            </p>

            <p className="mt-4 max-w-[400px] text-[15.5px] leading-[27px] text-[#dde1ee]">
              Thoughtfully proportioned 2 and 3 BHK courtyard residences framed by
              landscaped gardens, sunlit open-to-sky shafts, an open-air pool, and
              a private clubhouse.
            </p>

            <a
              href="/gallery?project=Aristo%20Marvel"
              className="mt-4 pb-1.5 border-b border-[#8a8062] text-[15px] font-bold text-[#edd196] hover:border-[#edd196] transition-colors"
            >
              View Aristo Marvel renders →
            </a>
          </div>
        </article>
      </div>
    </section>
  


      {/* LEADERSHIP TEAM */}
      <section id="leadership" className="py-16 border-y border-[#e4dfd2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="text-[#b09242] uppercase tracking-[3px] text-xs mb-3">
              The people behind Aakruthi
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              Meet Our Leadership
            </h2>

            <p className="text-gray-600 text-sm leading-7 mt-4">
              Meet the people who contribute their experience,
              vision and commitment towards creating thoughtfully
              designed residential spaces.
            </p>
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section id="gallery" className="py-16 ">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 ">
          <div className="mb-8">
            <p className="text-[#b09242] text-xs uppercase tracking-[3px] mb-3">
              A different kind of living
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              From daylight to dusk
            </h2>
          </div>

          <div className=" flex space-y-6 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 grid justfy-center items-center">             {gallery.map((item, index) => (
              <div key={item.title} className="flex flex-col justify-center items-center">
                <div className="relative h-[280px] md:h-[450px] overflow-hidden gap-2.5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

                  {index === 1 && (
                    <p className="absolute bottom-7 left-7 text-white text-2xl md:text-4xl tracking-[5px] font-serif">
                      ARISTO MARVEL
                    </p>
                  )}
                </div>

                <p className="text-xs mt-3 text-[#555]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          <div className="text-right mt-6">
            <a
              href="#contact"
              className="text-xs uppercase tracking-widest border-b border-[#b09242] pb-2"
            >
              Open the full gallery →
            </a>
          </div>
        </div>
      </section>

      {/* LIFESTYLE SECTION */}
     <section className="py-16 max-w-7xl mx-auto px-6 lg:px-12 ">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          {/* LEFT: text + main image */}
          <div>
            <p className="text-[#b09242] uppercase tracking-[3px] text-xs mb-3">
              The courtyard advantage
            </p>

            <h2 className="font-serif text-4xl md:text-5xl">
              Designed for life around the courtyard.
            </h2>

            <p className="text-gray-600 text-sm leading-7 mt-4">
              More than just a home, it is a thoughtfully planned
              living experience. Discover open green spaces,
              welcoming surroundings and spaces designed for
              meaningful everyday moments.
            </p>

            <a
              href="#contact"
              className="inline-block mt-5 border-b border-[#b09242] pb-2 text-xs uppercase tracking-widest hover:text-[#b09242] transition"
            >
              Explore our philosophy →
            </a>

            <div className="mt-8 h-[260px] md:h-[420px] overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600"
                alt="Beautiful courtyard architecture"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* RIGHT: features */}
          <div className="space-y-3">
            {features.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-[36px_1fr] items-start gap-4 py-5 border-b border-[#e4dfd2]"
              >
                <div className="border border-[#142337] text-[#142337] w-9 h-9 flex items-center justify-center text-sm">
                  {item.number}
                </div>

                <div>
                  <h3 className="font-serif text-xl md:text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-gray-500 text-sm mt-1 leading-6">
                    {item.description}
                  </p>

                  <p className="text-[#b09242] text-[10px] uppercase tracking-widest mt-3">
                    Thoughtfully designed
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCE PARTNERS */}
     <section className="bg-[#f7f5ed] py-14 lg:py-20 font-['Segoe_UI',system-ui,sans-serif]">
        <div className="max-w-[1260px] mx-auto px-6 lg:px-10 grid lg:grid-cols-[1fr_1.285fr] gap-10 items-center">
          {/* LEFT: text */}
          <div>
            <p className="text-[11.5px] leading-4 font-bold uppercase tracking-[1.6px] text-[#7a5a17]">
              Seamless financing
            </p>

            <h2 className="mt-3 max-w-[390px] font-[Georgia,serif] text-4xl md:text-[51px] leading-[1.04] tracking-[-0.04em] text-[#172232]">
              Approved home finance partners
            </h2>

            <p className="mt-4 max-w-[375px] text-[15.5px] leading-[26px] text-[#4b5563]">
              Pre-vetted project documentation for smooth loan processing with
              leading financial institutions.
            </p>
          </div>

          {/* RIGHT: bank grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-[#dedbd0]">
            {[
              "State Bank of India",
              "LIC Housing Finance",
              "Axis Bank",
              "ICICI Bank",
              "ING Vysya Bank",
              "Deutsche Bank",
            ].map((bank) => (
              <div
                key={bank}
                className="h-[65px] flex items-center justify-center px-3 bg-[#fefdf8] border-r border-b border-[#dedbd0] text-center"
              >
                <p className="text-sm font-bold text-[#111e33]">{bank}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section id="contact" className="py-16 border-t border-[#e4dfd2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <p className="text-[#c5a34e] text-xs uppercase tracking-[3px] mb-3">
            Visit us & experience
          </p>

          <h2 className="font-serif text-4xl md:text-6xl max-w-2xl">
            Come see it for yourself.
          </h2>

          <p className="text-gray-600 text-sm leading-7 mt-4 max-w-lg">
            Discover a home that brings architecture,
            comfort and thoughtful living together.
            Your next chapter begins here.
          </p>

          <div className="flex flex-wrap gap-4 mt-7">
            <a
              href="mailto:info@aakruthi.com"
              className="border border-[#c5a34e] text-[#142337] px-7 py-3.5 text-xs uppercase tracking-widest hover:bg-[#c5a34e] transition"
            >
              Enquire now →
            </a>

            <a
              href="#developments"
              className="border border-[#142337]/40 px-7 py-3.5 text-xs uppercase tracking-widest hover:border-[#c5a34e] transition"
            >
              Browse homes →
            </a>
          </div>
        </div>
      </section>

     
      {/* VISIT US CTA + FOOTER */}
      <footer className="bg-[#101d2d] text-white">

        {/* FINAL CTA */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">

            <div>
              <p className="text-[#d5b45b] uppercase tracking-[3px] text-xs font-semibold mb-4">
                <span className="inline-block w-8 h-px bg-[#d5b45b] mr-3 align-middle" />
                Visit us in Bengaluru
              </p>

              <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight">
                Come see it{" "}
                <span className="italic text-[#e7c77e]">
                  for yourself.
                </span>
              </h2>

              <p className="text-gray-300 text-sm md:text-lg leading-8 mt-4 max-w-xl">
                Request model floor plans, brochures, or a guided
                walkthrough at Electronic City Phase 1.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 shrink-0">
              <a
                href="/contact"
                className="bg-[#c5a34e] text-[#101d2d] px-7 py-5 text-sm font-semibold hover:bg-[#dfc477] transition"
              >
                Enquire now <span className="ml-4">→</span>
              </a>

              <a
                href="/home-view"
                className="border border-white/30 text-white px-7 py-5 text-sm font-semibold hover:bg-white hover:text-[#101d2d] transition"
              >
                Home views <span className="ml-2">↗</span>
              </a>
            </div>

          </div>
        </section>

        {/* DIVIDER */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="border-t border-white/15" />
        </div>

        {/* FOOTER CONTENT */}
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-14">

          <div className="grid md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.2fr] gap-12 lg:gap-20">

            {/* COMPANY DETAILS */}
            <div>
              <img
                src="/images/logo.jpg"
                alt="Aakruthi Group of Companies"
                className="w-44 h-auto object-contain mb-5"
              />

              <p className="text-gray-300 text-sm leading-8 max-w-md">
                Vastu-compliant residential communities in
                South Bengaluru crafted with enduring
                architectural proportion.
              </p>

              <p className="text-[#e7c77e] text-sm leading-7 mt-5">
                Approved lenders: SBI · LIC HFL · Axis · ICICI · Deutsche Bank
              </p>
            </div>

            {/* EXPLORE LINKS */}
            <div>
              <h3 className="font-serif text-2xl mb-7">
                Explore
              </h3>

              <ul className="space-y-4 text-gray-300 text-sm">
                <li>
                  <a href="/" className="hover:text-[#d5b45b] transition">
                    Home
                  </a>
                </li>

                <li>
                  <a href="/about" className="hover:text-[#d5b45b] transition">
                    About Us
                  </a>
                </li>

                <li>
                  <a href="/features" className="hover:text-[#d5b45b] transition">
                    Features & Specs
                  </a>
                </li>

                <li>
                  <a href="/home-view" className="hover:text-[#d5b45b] transition">
                    Home Views
                  </a>
                </li>

                <li>
                  <a href="/contact" className="hover:text-[#d5b45b] transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* OFFICE ADDRESS */}
            <div>
              <h3 className="font-serif text-2xl mb-7">
                Bengaluru Office
              </h3>

              <p className="text-gray-300 text-sm leading-8">
                10th Cross Road, Neeladri Layout,
                <br />
                Electronic City Phase 1, Hosur Road,
                <br />
                Bengaluru – 560100
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=10th+Cross+Road+Neeladri+Layout+Electronic+City+Phase+1+Bengaluru+560100"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-5 text-[#e7c77e] text-sm font-semibold border-b border-white/30 pb-1 hover:text-white transition"
              >
                Open in Google Maps ↗
              </a>
            </div>

          </div>
        </section>

        {/* BOTTOM COPYRIGHT */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="border-t border-white/15 py-7 flex flex-col md:flex-row justify-between items-center gap-5">

            <p className="text-gray-400 text-sm">
              © 2026 Aakruthi Group of Companies · Enriching Humanity
            </p>

            <a
              href="#top"
              className="border border-white/25 px-5 py-3 text-[#e7c77e] text-xs font-semibold hover:bg-[#c5a34e] hover:text-[#101d2d] transition"
            >
              Back to top ↑
            </a>

          </div>
        </div>

      </footer>

    </main>
  );
}

export default Home;
