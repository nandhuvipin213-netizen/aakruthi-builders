
import { useState } from "react";

function Features() {
    const [view, setView] = useState<"Day" | "Night">("Day");
    const [plan, setPlan] = useState<"2 BHK" | "3 BHK">("2 BHK");

    // DESIGN FEATURES
    const designFeatures = [
        {
            number: "01",
            title: "Courtyard-first planning",
            description:
                "Landscaped courtyards and perimeter roads give residents shared green spaces.",
        },
        {
            number: "02",
            title: "Vastu, light and air",
            description:
                "Vastu-led layouts, fewer shared walls and open-to-sky shafts support daylight and cross-ventilation.",
        },
        {
            number: "03",
            title: "Spaces for all ages",
            description:
                "Children’s play, exercise and quiet seating are planned into the community.",
        },
        {
            number: "04",
            title: "Legal and lender review",
            description:
                "Aakruthi lists project vetting and finance pre-approvals. Ask the team for current documentation.",
        },
    ];

    // GALLERY IMAGES
    const galleryImages = [
        {
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
            title: "Courtyard facade",
        },
        {
            image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
            title: "Garden courtyard",
        },
        {
            image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=900",
            title: "Modern architecture",
        },
        {
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900",
            title: "Beautiful residences",
        },
        {
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900",
            title: "Premium living",
        },
    ];

    // MATERIALS AND FINISHES
    const materials = [
        {
            title: "Flooring & surfaces",
            tag: "Premium finish",
            items: [
                "Premium vitrified flooring",
                "Elegant bedroom finishes",
                "Anti-skid bathroom tiles",
                "Quality wall finishes",
            ],
        },
        {
            title: "Kitchen & utility",
            tag: "Functional design",
            items: [
                "Well-planned kitchen spaces",
                "Quality kitchen fittings",
                "Utility area provision",
                "Modern plumbing fixtures",
            ],
        },
        {
            title: "Bath & sanitary",
            tag: "Quality fittings",
            items: [
                "Premium sanitary fittings",
                "Modern bathroom fixtures",
                "Elegant wash basins",
                "Quality CP fittings",
            ],
        },
        {
            title: "Doors, windows & hardware",
            tag: "Fine detailing",
            items: [
                "Quality main door",
                "Durable internal doors",
                "Elegant window systems",
                "Reliable hardware fittings",
            ],
        },
    ];

    // INFRASTRUCTURE AND SAFETY
    const facilities = [
        "24/7 security and surveillance",
        "Fire safety measures",
        "Dedicated parking spaces",
        "Power backup provisions",
        "Modern elevators",
        "Well-planned access roads",
        "Rainwater harvesting",
        "Landscaped common areas",
        "Waste management systems",
        "Secure entrance facilities",
    ];

    return (
        <main className="bg-[#f8f6ef] text-[#172438]">

            {/* HERO SECTION */}
            <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-20">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px] mb-6">
                            Aakruthi residences · Signature living
                        </p>

                        <h1 className="font-serif text-5xl md:text-6xl leading-[1.1]">
                            From façade
                            <br />
                            to <span className="italic text-[#b3974d]">floor plan.</span>
                        </h1>

                        <p className="text-gray-600 text-sm leading-7 mt-7 max-w-md">
                            Every detail has a purpose. From the architecture
                            that welcomes you to the spaces that make everyday
                            living beautiful, discover thoughtful design at
                            every level.
                        </p>

                        <a
                            href="#design"
                            className="inline-block mt-8 bg-[#c4a34f] text-[#142337] px-7 py-4 text-[10px] uppercase tracking-widest hover:bg-[#d7bd78] transition"
                        >
                            See the architectural story →
                        </a>

                        <div className="mt-7">
                            <a
                                href="#floorplans"
                                className="text-xs border-b border-[#ad9146] pb-2"
                            >
                                View floor plans →
                            </a>
                        </div>
                    </div>

                    <div className="relative">
                        <img
                            src="/images/features.jpg"
                            alt="Architectural courtyard"
                            className="w-full h-[300px] md:h-[430px] object-cover"
                        />

                        <div className="bg-[#142337] text-white p-5 md:p-6">
                            <p className="text-[#d0b45f] text-[9px] uppercase tracking-[3px]">
                                Designed around you
                            </p>

                            <p className="font-serif text-xl mt-2">
                                Architecture meets everyday living.
                            </p>
                        </div>
                    </div>

                </div>
            </section>

            {/* PROJECT HIGHLIGHTS */}
            <section className="border-y border-[#e5dfd1] bg-[#fbfaf5]">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4">

                    {[
                        ["01", "Thoughtful planning"],
                        ["02", "Natural daylight"],
                        ["03", "Open green spaces"],
                        ["04", "Modern amenities"],
                    ].map(([num, title]) => (
                        <div
                            key={num}
                            className="py-7 px-4 border-r border-[#e5dfd1] last:border-r-0"
                        >
                            <p className="text-[#ad9146] text-[10px]">{num}</p>
                            <p className="font-serif text-base mt-2">{title}</p>
                        </div>
                    ))}

                </div>
            </section>

            {/* DESIGN PHILOSOPHY */}
            <section
                id="design"
                className="bg-[#fefdf8] font-['Segoe_UI',system-ui,sans-serif]"
            >
                <div className="max-w-[1252px] mx-auto px-6 lg:px-9 pt-9 pb-9">

                    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5 mb-8">
                        <div>
                            <p className="flex items-center gap-2.5 text-[13px] leading-[18px] font-bold uppercase tracking-[2px] text-[#4b5666]">
                                <span className="w-6 h-px bg-[#c5a050]" />
                                Design philosophy
                            </p>

                            <h2 className="mt-2.5 font-[Georgia,serif] text-4xl md:text-[65px] leading-none tracking-[-0.047em] text-[#172232]">
                                What guides the design
                            </h2>
                        </div>

                        <p className="max-w-[345px] lg:max-w-[361px] lg:pr-4 lg:-mb-1 text-[15px] leading-[25px] text-[#4b5563]">
                            Four foundational engineering principles applied
                            across every residential enclave in Electronic City.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">

                        {designFeatures.map((item) => (
                            <div
                                key={item.number}
                                className="min-h-[209px] bg-[#f7f5ed] border border-[#dcd7c8] border-t-[3px] border-t-[#c5a050] px-5 pt-6 pb-6"
                            >
                                <div className="w-9 h-9 flex items-center justify-center bg-[#172232] font-[Georgia,serif] text-sm text-[#edd196]">
                                    {item.number}
                                </div>

                                <h3 className="mt-3.5 font-[Georgia,serif] text-[21px] leading-7 text-[#111b2b]">
                                    {item.title}
                                </h3>

                                <p className="mt-2.5 text-sm leading-[23.5px] text-[#4b5563]">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* DAYLIGHT GALLERY */}
            <section className="bg-[#122136] text-white py-14 md:py-16">
                <div className="max-w-[1440px] mx-auto px-5 md:px-8 lg:px-12">

                    <div className="flex flex-wrap justify-between items-end gap-5 mb-8">
                        <div>
                            <p className="text-[#d2b35c] uppercase tracking-[3px] text-[10px]">
                                Architecture and atmosphere
                            </p>

                            <h2 className="font-serif text-4xl md:text-5xl mt-3">
                                Daylight to after dark
                            </h2>
                        </div>

                        {/* DAY / NIGHT BUTTONS */}
                        <div className="flex gap-2">
                            {(["Day", "Night"] as const).map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setView(item)}
                                    className={`px-5 py-3 text-xs transition ${
                                        view === item
                                            ? "bg-[#c5a34e] text-[#142337]"
                                            : "border border-white/30 text-white hover:border-[#c5a34e]"
                                    }`}
                                >
                                    {item} view
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-[0.75fr_2fr] gap-5">

                        {/* LEFT THUMBNAILS */}
                        <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">

                            {galleryImages.map((item, index) => (
                                <button
                                    key={item.title}
                                    onClick={() =>
                                        setView(index % 2 === 0 ? "Day" : "Night")
                                    }
                                    className="group relative text-left overflow-hidden"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-[110px] sm:h-[140px] lg:h-[105px] xl:h-[125px] object-cover group-hover:scale-105 transition duration-500"
                                    />

                                    <div className="absolute inset-0 bg-black/25 group-hover:bg-black/10 transition" />

                                    <p className="absolute bottom-2 left-3 text-white text-[10px] tracking-wide">
                                        {item.title}
                                    </p>
                                </button>
                            ))}

                        </div>

                        {/* MAIN IMAGE */}
                        <div className="relative min-h-[350px] md:min-h-[480px] lg:min-h-full overflow-hidden">

                            <img
                                src={
                                    view === "Day"
                                        ? "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600"
                                        : "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600"
                                }
                                alt={`Residence ${view} view`}
                                className={`absolute inset-0 w-full h-full object-cover transition duration-500 ${
                                    view === "Night" ? "brightness-75" : ""
                                }`}
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                                <div className="flex justify-between items-end gap-4">

                                    <div>
                                        <p className="text-[#d7bd78] text-[10px] uppercase tracking-[3px]">
                                            Aakruthi residences
                                        </p>

                                        <h3 className="font-serif text-3xl md:text-4xl mt-2">
                                            {view === "Day"
                                                ? "The beauty of daylight."
                                                : "A different kind of evening."}
                                        </h3>

                                        <p className="text-gray-200 text-xs mt-3">
                                            Thoughtful architecture. Beautiful surroundings.
                                        </p>
                                    </div>

                                    <span className="border border-white/60 px-4 py-2 text-xs shrink-0">
                                        {view} view
                                    </span>

                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </section>

            {/* LIFE BEYOND YOUR DOOR */}
            <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
                <div className="grid lg:grid-cols-2 gap-10 items-center">

                    <div className="overflow-hidden">
                        <img
                            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1400"
                            alt="Residential swimming pool"
                            className="w-full h-[330px] md:h-[480px] object-cover"
                        />
                    </div>

                    <div>
                        <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px]">
                            More than a residence
                        </p>

                        <h2 className="font-serif text-4xl md:text-5xl mt-4">
                            Life beyond your door.
                        </h2>

                        <p className="text-gray-500 text-sm leading-7 mt-6">
                            A home is more than the space inside your walls.
                            It is the moments you share, the spaces you enjoy
                            and the experiences that make everyday living
                            special.
                        </p>

                        <div className="grid grid-cols-2 gap-3 mt-8">
                            {[
                                "Open and welcoming spaces",
                                "Community living",
                                "Green and relaxing areas",
                                "Spaces for every generation",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="border border-[#e3ddcf] bg-[#fbfaf5] p-4 text-xs"
                                >
                                    <span className="text-[#b4974b] mr-2">✦</span>
                                    {item}
                                </div>
                            ))}
                        </div>

                        <a
                            href="#materials"
                            className="inline-block mt-8 bg-[#142337] text-white px-6 py-4 text-[10px] uppercase tracking-widest hover:bg-[#c5a34e] hover:text-[#142337] transition"
                        >
                            Explore the details →
                        </a>
                    </div>

                </div>
            </section>

            {/* MATERIALS AND FINISHES */}
            <section id="materials" className="bg-[#efede5] py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">

                    <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px]">
                        Quality in every detail
                    </p>

                    <h2 className="font-serif text-4xl md:text-5xl mt-3">
                        Materials & finishes
                    </h2>

                    <p className="text-gray-500 text-sm mt-5 max-w-xl leading-7">
                        Carefully considered materials and finishes that bring
                        durability, comfort and elegance into everyday living.
                    </p>

                    <div className="grid sm:grid-cols-2 gap-5 mt-10">

                        {materials.map((item) => (
                            <div
                                key={item.title}
                                className="bg-[#fbfaf5] border border-[#e2ddcf] p-7"
                            >
                                <div className="flex justify-between items-center gap-3">
                                    <h3 className="font-serif text-2xl">
                                        {item.title}
                                    </h3>

                                    <span className="text-[#ad9146] text-[9px] uppercase tracking-wider whitespace-nowrap">
                                        {item.tag}
                                    </span>
                                </div>

                                <div className="border-t border-[#e5dfd1] mt-6 pt-5 space-y-4">
                                    {item.items.map((feature) => (
                                        <p
                                            key={feature}
                                            className="text-gray-600 text-xs flex gap-3"
                                        >
                                            <span className="text-[#b4974b]">✧</span>
                                            {feature}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* INFRASTRUCTURE AND SAFETY */}
            <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">

                <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px]">
                    Community and convenience
                </p>

                <h2 className="font-serif text-4xl md:text-5xl mt-3">
                    Infrastructure & safety
                </h2>

                <p className="text-gray-500 text-sm mt-5 max-w-xl leading-7">
                    Thoughtful infrastructure and essential provisions designed
                    to make everyday life comfortable and secure.
                </p>

                <div className="grid sm:grid-cols-2 gap-3 mt-10">

                    {facilities.map((item, index) => (
                        <div
                            key={item}
                            className="flex items-center gap-4 p-5 bg-[#fbfaf5] border border-[#e5dfd1] hover:border-[#b4974b] transition"
                        >
                            <span className="bg-[#142337] text-[#d5b45b] w-8 h-8 flex items-center justify-center text-[10px] shrink-0">
                                {String(index + 1).padStart(2, "0")}
                            </span>

                            <p className="text-xs md:text-sm">{item}</p>
                        </div>
                    ))}

                </div>
            </section>

            {/* FLOOR PLANS */}
            <section id="floorplans" className="bg-[#efede5] py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-12">

                    <p className="text-[#ad9146] uppercase tracking-[3px] text-[10px]">
                        Thoughtfully planned homes
                    </p>

                    <h2 className="font-serif text-4xl md:text-5xl mt-3">
                        2 & 3 BHK floor plans
                    </h2>

                    <p className="text-gray-500 text-sm mt-5 max-w-2xl leading-7">
                        Discover intelligently planned layouts that balance
                        private spaces, shared living areas and everyday functionality.
                    </p>

                    <div className="flex gap-3 mt-8">

                        {(["2 BHK", "3 BHK"] as const).map((item) => (
                            <button
                                key={item}
                                onClick={() => setPlan(item)}
                                className={`px-7 py-3 text-xs transition ${
                                    plan === item
                                        ? "bg-[#142337] text-white"
                                        : "border border-[#142337]/30 text-[#142337]"
                                }`}
                            >
                                {item}
                            </button>
                        ))}

                    </div>

                    <div className="bg-[#fbfaf5] border border-[#e2ddcf] mt-6 p-5 md:p-10">

                        <div className="flex flex-wrap justify-between gap-3 mb-7">
                            <div>
                                <h3 className="font-serif text-2xl">
                                    {plan} residence
                                </h3>

                                <p className="text-gray-500 text-xs mt-2">
                                    Thoughtful space planning and modern layouts.
                                </p>
                            </div>

                            <span className="text-[#ad9146] text-[10px] uppercase tracking-widest">
                                Residential layout
                            </span>
                        </div>

                        <div className="min-h-[280px] md:min-h-[450px] flex items-center justify-center bg-white">
                            <img
                                src={
                                    plan === "2 BHK"
                                        ? "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1400"
                                        : "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1400"
                                }
                                alt={`${plan} sample interior layout reference`}
                                className="w-full max-h-[500px] object-contain"
                            />
                        </div>

                        <p className="text-gray-500 text-xs mt-5">
                            {plan} · Illustrative design reference. Replace with
                            the approved architectural floor plan.
                        </p>

                    </div>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <a
                            href="#contact"
                            className="bg-[#c5a34e] text-[#142337] px-7 py-4 text-[10px] uppercase tracking-widest hover:bg-[#d8bd78] transition"
                        >
                            Enquire about plans →
                        </a>

                        <a
                            href="#contact"
                            className="border border-[#142337]/30 px-7 py-4 text-[10px] uppercase tracking-widest"
                        >
                            Request a brochure
                        </a>
                    </div>

                </div>
            </section>

            {/* FINAL CTA */}
            <section id="contact" className="bg-[#122136] text-white">
                <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 grid md:grid-cols-2 gap-10 items-center">

                    <div>
                        <p className="text-[#d2b35c] text-[10px] uppercase tracking-[3px]">
                            Aakruthi residences
                        </p>

                        <h2 className="font-serif text-4xl md:text-5xl mt-4">
                            Walk through your next home.
                        </h2>

                        <p className="text-gray-300 text-sm leading-7 mt-5 max-w-md">
                            Explore thoughtfully designed residences and
                            experience a lifestyle created around you.
                        </p>

                        <div className="flex flex-wrap gap-3 mt-8">
                            <a
                                href="mailto:info@aakruthi.com"
                                className="bg-[#c5a34e] text-[#142337] px-6 py-4 text-[10px] uppercase tracking-widest"
                            >
                                Book a visit →
                            </a>

                            <a
                                href="#floorplans"
                                className="border border-white/40 px-6 py-4 text-[10px] uppercase tracking-widest"
                            >
                                See floor plans
                            </a>
                        </div>
                    </div>

                    <img
                        src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200"
                        alt="Aakruthi residential architecture"
                        className="w-full h-[300px] md:h-[390px] object-cover"
                    />

                </div>
            </section>

        </main>
    );
}

export default Features;
