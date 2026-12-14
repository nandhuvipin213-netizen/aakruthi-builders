
import { useState } from "react";

type LocationTab =
  | "IT & Tech Corridors"
  | "Metro & Expressways"
  | "Schools & Healthcare";

function Contact() {
  const [enquiryType, setEnquiryType] = useState("Schedule a site visit");
  const [bhk, setBhk] = useState("3 BHK");
  const [visitTime, setVisitTime] = useState("10:30 AM – 12:00 PM");
  const [locationTab, setLocationTab] = useState<LocationTab>(
    "IT & Tech Corridors"
  );
  const [submitted, setSubmitted] = useState(false);

  const locations: Record<
    LocationTab,
    { time: string; title: string; description: string }[]
  > = {
    "IT & Tech Corridors": [
      {
        time: "8 mins",
        title: "Infosys & Wipro Gate, E-City Phase 1",
        description: "From Neeladri Layout, E-City Phase 1",
      },
      {
        time: "10 mins",
        title: "Tech Mahindra & TCS Campus",
        description: "From Neeladri Layout, E-City Phase 1",
      },
      {
        time: "22 mins",
        title: "HSR Layout & Silk Board Junction",
        description: "From Neeladri Layout, E-City Phase 1",
      },
      {
        time: "28 mins",
        title: "Koramangala & Outer Ring Road",
        description: "From Neeladri Layout, E-City Phase 1",
      },
    ],

    "Metro & Expressways": [
      {
        time: "8 mins",
        title: "Electronic City Metro Station",
        description: "Convenient metro connectivity",
      },
      {
        time: "12 mins",
        title: "Electronic City Elevated Expressway",
        description: "Easy access to major roads",
      },
      {
        time: "22 mins",
        title: "Silk Board Junction",
        description: "Connectivity towards central Bengaluru",
      },
      {
        time: "35 mins",
        title: "Bengaluru NICE Road",
        description: "Access to major city corridors",
      },
    ],

    "Schools & Healthcare": [
      {
        time: "10 mins",
        title: "Nearby Schools",
        description: "Convenient access to educational institutions",
      },
      {
        time: "12 mins",
        title: "Healthcare Centres",
        description: "Healthcare facilities nearby",
      },
      {
        time: "15 mins",
        title: "Multi-speciality Hospitals",
        description: "Access to medical facilities",
      },
      {
        time: "18 mins",
        title: "Shopping & Essentials",
        description: "Everyday convenience close to home",
      },
    ],
  };

  const enquiryOptions = [
    "Schedule a site visit",
    "Request floor plans & pricing",
    "Home finance assistance",
    "Vendor or JV partnership",
  ];

  const timeOptions = [
    "10:30 AM – 12:00 PM",
    "02:30 PM – 04:00 PM",
    "04:30 PM – 06:00 PM",
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(
        "10th Cross Road, Neeladri Layout, Electronic City Phase 1, Bengaluru – 560100"
      );
      alert("Address copied successfully!");
    } catch {
      alert("Unable to copy address. Please copy it manually.");
    }
  };

  return (
    <main id="top" className="bg-[#f8f6ee] text-[#172438]">

      {/* HERO SECTION */}
      <section className="relative min-h-[420px] md:min-h-[460px] flex items-center overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800"
          alt="Aakruthi residential property"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-[#101e30]/85" />

        <div className="relative z-10 max-w-[1440px] mx-auto w-full px-5 md:px-8 lg:px-12 py-16">

          <p className="text-[#d5b45b] text-[10px] uppercase tracking-[3px] mb-4">
            Contact & site visits
          </p>

          <h1 className="font-serif text-4xl md:text-6xl text-white leading-[1.1] max-w-2xl">
            Begin a conversation
            <br />
            with <span className="italic text-[#d5b45b]">Aakruthi.</span>
          </h1>

          <p className="text-gray-300 text-sm leading-7 mt-5 max-w-xl">
            Request floor plans, arrange a private walkthrough
            at Aristo Marvel, or connect with our Electronic
            City advisory desk.
          </p>

          <div className="grid sm:grid-cols-2 gap-3 mt-7 max-w-3xl">

            <div className="bg-[#17283e]/90 border-l-2 border-[#d5b45b] p-4 flex items-center gap-4">
              <span className="w-3 h-3 rounded-full bg-emerald-400 shrink-0" />

              <div>
                <p className="text-white text-sm font-semibold">
                  Advisory Desk Open Now
                </p>
                <p className="text-gray-400 text-[10px] mt-1">
                  Mon – Sun · 10:00 AM – 6:30 PM IST
                </p>
              </div>
            </div>

            <div className="bg-[#17283e]/90 border-l-2 border-[#d5b45b] p-4">
              <p className="text-white text-sm font-semibold">
                Zero-Brokerage Direct Desk
              </p>
              <p className="text-gray-400 text-[10px] mt-1">
                Official Builder Sales & Home Loan Support
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* OFFICE DETAILS + PROJECT ENQUIRY */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 py-10 md:py-14">

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-start">

          {/* LEFT COLUMN - OFFICE DETAILS AND MAP */}
          <div className="bg-[#122136] text-white p-5 md:p-7">

            <p className="text-[#d5b45b] uppercase tracking-[3px] text-[10px]">
              Corporate & site office
            </p>

            <h2 className="font-serif text-3xl mt-2">
              Visit Aristo Marvel
            </h2>

            <p className="text-gray-300 text-sm leading-6 mt-3">
              Experience the central courtyard and model apartments
              in person at our Electronic City Phase 1 office.
            </p>

            {/* ADDRESS */}
            <div className="mt-5">

              <div className="bg-[#1a2a40] border border-white/10 p-4">

                <p className="text-[#d5b45b] text-[9px] uppercase tracking-widest">
                  Site & office address
                </p>

                <p className="text-xs mt-2 leading-6">
                  10th Cross Road, Neeladri Layout,
                  <br />
                  Electronic City Phase 1, Bengaluru – 560100
                </p>

                <button
                  type="button"
                  onClick={copyAddress}
                  className="mt-3 bg-[#26374b] px-3 py-2 text-[9px] text-[#d5b45b] uppercase tracking-wider hover:bg-[#c5a34e] hover:text-[#142337] transition"
                >
                  Copy address
                </button>

              </div>

              {/* HOURS AND DIRECTIONS */}
              <div className="grid grid-cols-2 gap-3 mt-3">

                <div className="bg-[#1a2a40] border border-white/10 p-4">

                  <p className="text-[#d5b45b] text-[9px] uppercase tracking-widest">
                    Visiting hours
                  </p>

                  <p className="text-xs mt-2 leading-6">
                    Monday – Sunday
                    <br />
                    10:00 AM – 6:30 PM
                  </p>

                </div>

                <div className="bg-[#1a2a40] border border-white/10 p-4">

                  <p className="text-[#d5b45b] text-[9px] uppercase tracking-widest">
                    Navigation
                  </p>

                  <p className="text-gray-300 text-xs mt-2 leading-5">
                    Find our office location.
                  </p>

                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Neeladri+Layout+Electronic+City+Bengaluru"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#d5b45b] text-xs mt-2 inline-block hover:text-white"
                  >
                    Get directions →
                  </a>

                </div>

              </div>

            </div>

            {/* GOOGLE MAP */}
            <div className="mt-5 border border-white/10 h-[230px] md:h-[280px] overflow-hidden">

              <iframe
                title="Aakruthi office location"
                src="https://maps.google.com/maps?q=Neeladri%20Layout%20Electronic%20City%20Bengaluru&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                allowFullScreen
              />

            </div>

          </div>

          {/* RIGHT COLUMN - PROJECT ENQUIRY */}
          <div>

            <div className="mb-5">

              <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px]">
                Direct enquiry
              </p>

              <h2 className="font-serif text-3xl md:text-4xl mt-2">
                Project enquiry
              </h2>

              <p className="text-gray-500 text-sm mt-2">
                Share your preferences and our team will assist you.
              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="bg-[#fbfaf5] border border-[#e4dfd1] p-5 md:p-6"
            >

              {/* ENQUIRY TYPE */}
              <label className="block text-[#a58a45] text-[9px] uppercase tracking-[2px] font-semibold mb-3">
                Enquiry type
              </label>

              <div className="grid grid-cols-2 gap-2">

                {enquiryOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setEnquiryType(option)}
                    className={`px-3 py-3 border text-[10px] text-left transition ${
                      enquiryType === option
                        ? "bg-[#142337] text-white border-[#142337]"
                        : "border-[#d8d2c5] text-[#172438] hover:border-[#c5a34e]"
                    }`}
                  >
                    {option}
                  </button>
                ))}

              </div>

              {/* HOME PREFERENCE */}
              <div className="grid grid-cols-2 gap-4 mt-5">

                <div>

                  <label className="block text-[#a58a45] text-[9px] uppercase tracking-[2px] font-semibold mb-2">
                    Home preference
                  </label>

                  <select
                    value={bhk}
                    onChange={(e) => setBhk(e.target.value)}
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  >
                    <option>2 BHK</option>
                    <option>3 BHK</option>
                    <option>2 & 3 BHK</option>
                  </select>

                </div>

                <div>

                  <label className="block text-[#a58a45] text-[9px] uppercase tracking-[2px] font-semibold mb-2">
                    Visit window
                  </label>

                  <select
                    value={visitTime}
                    onChange={(e) => setVisitTime(e.target.value)}
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  >
                    {timeOptions.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>

                </div>

              </div>

              {/* FORM INPUTS */}
              <div className="grid grid-cols-2 gap-4 mt-5">

                <div>

                  <label className="block text-xs font-semibold mb-2">
                    Full name *
                  </label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  />

                </div>

                <div>

                  <label className="block text-xs font-semibold mb-2">
                    Phone number *
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    required
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  />

                </div>

                <div className="col-span-2">

                  <label className="block text-xs font-semibold mb-2">
                    Email address *
                  </label>

                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  />

                </div>

                <div>

                  <label className="block text-xs font-semibold mb-2">
                    Visit date
                  </label>

                  <input
                    type="date"
                    name="visitDate"
                    min={new Date().toISOString().split("T")[0]}
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  />

                </div>

                <div>

                  <label className="block text-xs font-semibold mb-2">
                    Development
                  </label>

                  <select
                    name="development"
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none focus:border-[#b4974b]"
                  >
                    <option>Aristo Marvel</option>
                    <option>Aristo Nova</option>
                    <option>Aristo Palm</option>
                    <option>Aristo Pearl</option>
                  </select>

                </div>

                <div className="col-span-2">

                  <label className="block text-xs font-semibold mb-2">
                    Message (optional)
                  </label>

                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Tell us about your requirements..."
                    className="w-full bg-white border border-[#d9d3c7] p-3 text-xs outline-none resize-y focus:border-[#b4974b]"
                  />

                </div>

              </div>

              {/* HIDDEN PREFERENCE VALUES */}
              <input type="hidden" name="enquiryType" value={enquiryType} />
              <input type="hidden" name="bhk" value={bhk} />
              <input type="hidden" name="visitTime" value={visitTime} />

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="w-full mt-5 bg-[#c5a34e] text-[#142337] px-6 py-4 text-[10px] uppercase tracking-widest font-semibold hover:bg-[#d8bd77] transition"
              >
                Submit enquiry →
              </button>

              <p className="text-gray-400 text-[10px] mt-3 text-center">
                Your details will be handled confidentially.
              </p>

              {submitted && (
                <p className="mt-4 bg-[#e9f3e9] text-green-800 p-3 text-sm">
                  Your enquiry details have been validated. Connect this
                  form to your backend to receive and store enquiries.
                </p>
              )}

            </form>

          </div>

        </div>
      </section>

      {/* STRATEGIC LOCATION */}
      <section className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 py-10 md:py-14">

        <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px]">
          Strategic location
        </p>

        <h2 className="font-serif text-3xl md:text-4xl mt-2">
          Connected to Electronic City Phase 1
        </h2>

        {/* LOCATION TABS */}
        <div className="flex flex-wrap gap-2 mt-5">

          {(Object.keys(locations) as LocationTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setLocationTab(tab)}
              className={`px-4 py-3 border text-[10px] transition ${
                locationTab === tab
                  ? "bg-[#142337] text-white border-[#142337]"
                  : "bg-white border-[#d8d2c5] hover:border-[#b4974b]"
              }`}
            >
              {tab}
            </button>
          ))}

        </div>

        {/* LOCATION CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-5">

          {locations[locationTab].map((item) => (
            <div
              key={item.title}
              className="bg-[#fbfaf5] border border-[#e2ddcf] border-t-2 border-t-[#c5a34e] p-5 hover:shadow-md transition"
            >

              <p className="font-serif text-3xl text-[#92763b]">
                {item.time}
              </p>

              <h3 className="font-semibold text-sm mt-3">
                {item.title}
              </h3>

              <p className="text-gray-500 text-[10px] mt-2 leading-5">
                {item.description}
              </p>

            </div>
          ))}

        </div>

        <p className="text-gray-400 text-[10px] mt-4">
          Travel times are illustrative estimates and may vary with traffic.
        </p>

      </section>

      {/* FOOTER */}
      <footer className="bg-[#101d2d] text-white">

        {/* FINAL CTA */}
        <section className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 py-12 md:py-16">

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7">

            <div>

              <p className="text-[#d5b45b] uppercase tracking-[3px] text-[10px] font-semibold mb-3">
                <span className="inline-block w-8 h-px bg-[#d5b45b] mr-3 align-middle" />
                Visit us in Bengaluru
              </p>

              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-tight">
                Come see it{" "}
                <span className="italic text-[#e7c77e]">
                  for yourself.
                </span>
              </h2>

              <p className="text-gray-300 text-sm leading-7 mt-3 max-w-xl">
                Request model floor plans, brochures, or a guided
                walkthrough at Electronic City Phase 1.
              </p>

            </div>

            <div className="flex flex-wrap gap-3 shrink-0">

              <a
                href="/contact"
                className="bg-[#c5a34e] text-[#101d2d] px-6 py-4 text-xs font-semibold hover:bg-[#dfc477] transition"
              >
                Enquire now →
              </a>

              <a
                href="/home-view"
                className="border border-white/30 text-white px-6 py-4 text-xs font-semibold hover:bg-white hover:text-[#101d2d] transition"
              >
                Home views ↗
              </a>

            </div>

          </div>

        </section>

        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">
          <div className="border-t border-white/15" />
        </div>

        {/* FOOTER CONTENT */}
        <section className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12 py-10">

          <div className="grid md:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.2fr] gap-9 lg:gap-16">

            {/* COMPANY */}
            <div>

              <img
                src="/images/logo.jpg"
                alt="Aakruthi Group of Companies"
                className="w-40 h-auto object-contain mb-4"
              />

              <p className="text-gray-300 text-sm leading-7 max-w-md">
                Vastu-compliant residential communities in
                South Bengaluru crafted with enduring
                architectural proportion.
              </p>

              <p className="text-[#e7c77e] text-xs leading-6 mt-4">
                Approved lenders: SBI · LIC HFL · Axis · ICICI · Deutsche Bank
              </p>

            </div>

            {/* EXPLORE */}
            <div>

              <h3 className="font-serif text-xl mb-5">
                Explore
              </h3>

              <ul className="space-y-3 text-gray-300 text-sm">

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

              <h3 className="font-serif text-xl mb-5">
                Bengaluru Office
              </h3>

              <p className="text-gray-300 text-sm leading-7">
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
                className="inline-block mt-4 text-[#e7c77e] text-xs font-semibold border-b border-white/30 pb-1 hover:text-white transition"
              >
                Open in Google Maps ↗
              </a>

            </div>

          </div>

        </section>

        {/* COPYRIGHT */}
        <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">

          <div className="border-t border-white/15 py-5 flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-400 text-xs">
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

export default Contact;
