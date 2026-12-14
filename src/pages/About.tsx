import { Link } from "react-router-dom";

function About() {
  const leaders = [
    {
      name: "Tarun Kumar Choudhary",
      role: "Managing Director",
      image: "/images/tarun.jpg",
      description:
        "Leads company strategy, land acquisition and architectural quality across Aakruthi’s Bengaluru developments.",
    },
    {
      name: "Mahaboob Sharif",
      role: "Director",
      image: "/images/mahaboob.jpeg",
      description:
        "Oversees engineering, project delivery and the customer experience across the Aristo communities.",
    },
    {
      name: "Narasimha",
      role: "Associate Director",
      image: "/images/narasimha.jpeg",
      description:
        "Contributes to the company's development initiatives and supports the growth of the Aristo portfolio.",
    },
    {
      name: "N Bharggav Adithya",
      role: "Associate Director",
      image: "/images/bharggav.jpeg",
      description:
        "Supports the company's strategic direction and development activities across its residential projects.",
    },
    {
      name: "Nayaz Khan",
      role: "Associate Director",
      image: "/images/nayaz.jpeg",
      description:
        "Contributes to project coordination and the continued development of Aakruthi communities.",
    },
  ];

  return (
    <main className="bg-[#f7f4ec] text-[#172234]">
      {/* HERO SECTION */}
      <section className="grid min-h-[750px] items-center gap-12 px-6 py-16 md:px-12 lg:grid-cols-[0.85fr_1.15fr] lg:px-14 lg:py-20">
        <div>
          <p className="mb-7 text-sm font-bold tracking-[3px] text-[#86601d]">
            AAKRUTHI GROUP OF COMPANIES
          </p>

          <h1 className="font-serif text-6xl leading-[1.05] tracking-[-3px] md:text-8xl">
            Homes with
            <br />
            room
            <br />
            <span className="italic text-[#86601d]">for life.</span>
          </h1>

          <p className="mt-8 max-w-lg text-lg leading-9 text-[#586477]">
            We build homes in Bengaluru around three everyday needs:
            natural light, fresh air and space to gather.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-8">
            <a
              href="#vision"
              className="bg-[#cba653] px-7 py-5 font-bold text-[#172234] transition hover:bg-[#e2c27b]"
            >
              Explore our vision&nbsp; ↓
            </a>

            <Link
              to="/contact"
              className="border-b-2 border-[#172234] pb-1 font-bold"
            >
              Get in touch →
            </Link>
          </div>
        </div>

        <div className="relative">
          <img
            src="/images/about.jpg"
            alt="Aristo Marvel residential building"
            className="relative z-10 h-[420px] w-full object-cover md:h-[650px]"
          />

          <div className="absolute -bottom-5 -right-5 z-0 h-full w-full bg-[#172234]" />

          <div className="relative z-10 flex justify-between bg-white px-5 py-5 text-sm md:text-base">
            <span>Aristo Marvel</span>
            <span className="text-[#586477]">
              Electronic City, Bengaluru
            </span>
          </div>
        </div>
      </section>

      {/* VISION AND ETHOS */}
      <section
        id="vision"
        className="grid items-center gap-12 border-t border-[#dedbd3] bg-[#fffdf9] px-6 py-24 md:px-12 lg:grid-cols-2 lg:px-14"
      >
        <div>
          <img
            src="/images/features.jpg"
            alt="Inside the Aristo Marvel courtyard"
            className="h-[350px] w-full object-cover md:h-[515px]"
          />

          <p className="border-b border-[#dedbd3] px-4 py-4">
            Inside the Aristo Marvel courtyard
          </p>
        </div>

        <div>
          <p className="mb-5 text-sm font-bold tracking-[3px] text-[#86601d]">
            VISION &amp; ETHOS
          </p>

          <h2 className="font-serif text-5xl leading-[1.05] tracking-[-2px] md:text-7xl">
            Homes that make room for everyday life
          </h2>

          <p className="mt-8 text-lg leading-9">
            Across Electronic City and Bengaluru’s growth corridors, our
            Aristo portfolio includes Nova, Palms, Pearl and our flagship,
            Aristo Marvel.
          </p>

          <p className="mt-5 text-lg leading-9">
            Landscaped greenery, cross-ventilation and shared outdoor areas
            help families make the most of the spaces between their homes.
          </p>

          <Link
            to="/features"
            className="mt-7 inline-block border-b-2 border-[#172234] pb-1 font-bold"
          >
            Explore builder features →
          </Link>
        </div>
      </section>

      {/* LEADERSHIP TEAM */}
      <section className="px-6 py-24 md:px-12 lg:px-14">
        <div className="mb-14">
          <p className="mb-5 text-sm font-bold tracking-[3px] text-[#86601d]">
            THE PEOPLE BEHIND AAKRUTHI
          </p>

          <h2 className="font-serif text-6xl tracking-[-2px] md:text-7xl">
            Our Leadership
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-9 text-[#586477]">
            Guided by experience, vision and a commitment to quality, our
            leadership team works together to create thoughtful residential
            communities.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {leaders.map((leader, index) => (
            <div
              key={leader.name}
              className="group bg-[#fffdf9] transition duration-300 hover:-translate-y-2"
            >
              <div className="overflow-hidden bg-[#e8e3d8]">
                <img
                  src={leader.image}
                  alt={leader.name}
                  className="h-[380px] w-full object-cover object-top transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="border-t-4 border-[#cba653] p-7">
                <p className="mb-3 text-xs font-bold tracking-[2px] text-[#86601d]">
                  {leader.role.toUpperCase()}
                </p>

                <h3 className="font-serif text-3xl leading-tight">
                  {leader.name}
                </h3>

                <p className="mt-5 text-base leading-8 text-[#586477]">
                  {leader.description}
                </p>

                <div className="mt-6 h-px w-12 bg-[#cba653] transition-all duration-300 group-hover:w-20" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* AAKRUTHI STANDARD */}
      <section className="bg-[#172234] px-6 py-24 text-white md:px-12 lg:px-14">
        <p className="mb-5 text-sm font-bold tracking-[3px] text-[#e5c27c]">
          THE AAKRUTHI STANDARD
        </p>

        <h2 className="mb-12 max-w-2xl font-serif text-5xl leading-tight tracking-[-2px] md:text-7xl">
          Four decisions
          <br />
          that shape a home
        </h2>

        <div className="grid items-start gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <div className="border-b border-[#596477] bg-[#e5c27c] px-5 py-6 font-bold text-[#172234]">
              Courtyard-first planning <span className="float-right">↗</span>
            </div>

            <div className="border-b border-[#596477] px-5 py-6 text-lg">
              Vastu, daylight and ventilation
              <span className="float-right">↗</span>
            </div>

            <div className="border-b border-[#596477] px-5 py-6 text-lg">
              Spaces for every generation
              <span className="float-right">↗</span>
            </div>

            <div className="border-b border-[#596477] px-5 py-6 text-lg">
              Transparent project documentation
              <span className="float-right">↗</span>
            </div>
          </div>

          <div>
            <img
              src="/images/features.jpg"
              alt="Aristo Marvel landscaped courtyard"
              className="h-[350px] w-full object-cover md:h-[500px]"
            />
          </div>
        </div>
      </section>

      {/* ARISTO PORTFOLIO */}
      <section className="px-6 py-24 md:px-12 lg:px-14">
        <p className="mb-5 text-sm font-bold tracking-[3px] text-[#86601d]">
          TRACK RECORD
        </p>

        <h2 className="mb-10 font-serif text-5xl tracking-[-2px] md:text-7xl">
          The Aristo portfolio
        </h2>

        <div className="grid border border-[#dedbd3] md:grid-cols-2 lg:grid-cols-4">
          <div className="bg-[#172234] p-8 text-white">
            <p className="mb-4 text-sm font-bold tracking-[2px] text-[#e5c27c]">
              FLAGSHIP DEVELOPMENT
            </p>
            <h3 className="font-serif text-4xl">Aristo Marvel</h3>
            <p className="mt-5 text-lg leading-9">
              A courtyard community with A and B wings, an open-air pool and
              an independent clubhouse.
            </p>
          </div>

          <div className="border-l border-[#dedbd3] bg-[#fffdf9] p-8">
            <p className="mb-4 text-sm font-bold tracking-[2px] text-[#86601d]">
              DELIVERED DEVELOPMENT
            </p>
            <h3 className="font-serif text-4xl">Aristo Nova</h3>
            <p className="mt-5 text-lg leading-9">
              Contemporary residences designed around practical layouts
              and natural light.
            </p>
          </div>

          <div className="border-l border-[#dedbd3] bg-[#fffdf9] p-8">
            <p className="mb-4 text-sm font-bold tracking-[2px] text-[#86601d]">
              DELIVERED DEVELOPMENT
            </p>
            <h3 className="font-serif text-4xl">Aristo Palms</h3>
            <p className="mt-5 text-lg leading-9">
              Green-lined residences with connections to Bengaluru’s IT
              corridors.
            </p>
          </div>

          <div className="border-l border-[#dedbd3] bg-[#fffdf9] p-8">
            <p className="mb-4 text-sm font-bold tracking-[2px] text-[#86601d]">
              DELIVERED DEVELOPMENT
            </p>
            <h3 className="font-serif text-4xl">Aristo Pearl</h3>
            <p className="mt-5 text-lg leading-9">
              Urban residences with layouts informed by Vastu principles.
            </p>
          </div>
        </div>

        <Link
          to="/home-view"
          className="mt-8 inline-block border-b-2 border-[#172234] pb-1 font-bold"
        >
          Explore the developments →
        </Link>
      </section>

      {/* ARCHITECTS AND ADVISORS */}
      <section className="grid gap-12 bg-[#fffdf9] px-6 py-24 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:px-14">
        <div className="border-t-4 border-[#cba653] pt-8">
          <h2 className="font-serif text-5xl leading-tight tracking-[-2px] md:text-7xl">
            Architects,
            <br />
            engineers
            <br />
            &amp; advisors
          </h2>
        </div>

        <div>
          {[
            ["DEVELOPMENT", "Aakruthi Group of Companies"],
            ["ARCHITECTURE", "ThinkTanqq Design Studio (TDS)"],
            ["RCC CONSULTING", "Structural Solutions, Bengaluru"],
            ["LEGAL ADVISORY", "D. O. Kotresh & N. Rajkumar"],
            ["VASTU CONSULTING", "Vedic Voice (T. Balraj Naidu)"],
          ].map(([role, name]) => (
            <div
              key={role}
              className="grid gap-3 border-b border-[#dedbd3] py-7 md:grid-cols-2"
            >
              <p className="text-sm font-bold tracking-[2px] text-[#86601d]">
                {role}
              </p>
              <p className="text-xl font-medium">{name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* VISIT US / ENQUIRY */}
      <section className="bg-[#101b2b] px-6 py-20 text-white md:px-12 lg:px-14">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
          <div>
            <p className="mb-5 text-sm font-bold tracking-[3px] text-[#e5c27c]">
              ─ &nbsp; VISIT US IN BENGALURU
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-7xl">
              Come see it{" "}
              <span className="italic text-[#e5c27c]">for yourself.</span>
            </h2>

            <p className="mt-5 max-w-lg text-lg leading-9 text-[#d5dce7]">
              Request model floor plans, brochures, or a guided walkthrough
              at Electronic City Phase 1.
            </p>
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="bg-[#cba653] px-7 py-5 font-bold text-[#172234] hover:bg-[#e5c27c]"
            >
              Enquire now &nbsp; →
            </Link>

            <Link
              to="/home-view"
              className="border border-[#596477] px-7 py-5 font-bold text-white hover:bg-white hover:text-[#172234]"
            >
              Home views ↗
            </Link>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="mt-24 border-t border-[#344052] pt-16">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <img
                src="/images/logo.jpg"
                alt="Aakruthi Group logo"
                className="mb-6 h-20 w-44 object-contain"
              />

              <p className="max-w-sm leading-8 text-[#d5dce7]">
                Vastu-compliant residential communities in South Bengaluru
                crafted with enduring architectural proportion.
              </p>

              <p className="mt-5 text-[#e5c27c]">
                Approved lenders: SBI · LIC HFL · Axis · ICICI · Deutsche Bank
              </p>
            </div>

            <div>
              <h3 className="mb-6 font-serif text-2xl">Explore</h3>

              <div className="flex flex-col gap-4 text-[#d5dce7]">
                <Link to="/">Home</Link>
                <Link to="/about">About Us</Link>
                <Link to="/features">Features &amp; Specs</Link>
                <Link to="/home-view">Home Views</Link>
                <Link to="/contact">Contact</Link>
              </div>
            </div>

            <div>
              <h3 className="mb-6 font-serif text-2xl">Bengaluru Office</h3>

              <p className="leading-8 text-[#d5dce7]">
                10th Cross Road, Neeladri Layout,
                <br />
                Electronic City Phase 1, Hosur Road,
                <br />
                Bengaluru – 560100
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Electronic+City+Phase+1+Bengaluru"
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block border-b border-[#cba653] pb-1 font-bold text-[#e5c27c]"
              >
                Open in Google Maps ↗
              </a>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-5 border-t border-[#344052] pt-7 text-sm text-[#aebbd0] md:flex-row md:items-center">
            <p>© 2026 Aakruthi Group of Companies · Enriching Humanity</p>

            <a
              href="#top"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="border border-[#596477] px-5 py-3 font-bold text-[#e5c27c]"
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </section>
    </main>
  );
}

export default About;
