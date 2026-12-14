
import { useState } from "react";

function HomeView() {
  const [activeCategory, setActiveCategory] = useState("All Views");
  const [activeView, setActiveView] = useState(0);
  const [nightMode, setNightMode] = useState(false);

  const views = [
    {
      title: "Corner façade",
      category: "Exterior",
      description: "Daylight view of the residential façade and rooftop edge.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600",
      elevation: "G + 5 Storeys + Rooftop Deck",
      planning: "100% Vastu-Aligned Layout",
      daylight: "Open-to-Sky Ventilation Shafts",
    },
    {
      title: "Façade after dark",
      category: "Exterior",
      description: "Experience the architecture illuminated after sunset.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600",
      elevation: "G + 5 Storeys + Rooftop Deck",
      planning: "Thoughtfully Planned Residences",
      daylight: "Beautifully Illuminated Spaces",
    },
    {
      title: "Entrance at dusk",
      category: "Exterior",
      description: "A welcoming entrance designed around everyday living.",
      image:
        "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600",
      elevation: "Elegant Main Entrance",
      planning: "Secure Access",
      daylight: "Landscaped Arrival Spaces",
    },
    {
      title: "Central courtyard",
      category: "Amenities",
      description: "An open courtyard connecting nature and community.",
      image:
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600",
      elevation: "Central Open Space",
      planning: "Community-Centred Design",
      daylight: "Open-to-Sky Courtyard",
    },
    {
      title: "Courtyard after dark",
      category: "Amenities",
      description: "A peaceful landscape experience after sunset.",
      image:
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600",
      elevation: "Landscaped Courtyard",
      planning: "Relaxing Community Spaces",
      daylight: "Thoughtful Outdoor Lighting",
    },
    {
      title: "Swimming pool",
      category: "Amenities",
      description: "A refreshing space to relax and unwind.",
      image:
        "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?w=1600",
      elevation: "Lifestyle Amenities",
      planning: "Recreation and Relaxation",
      daylight: "Open Leisure Spaces",
    },
    {
      title: "Living spaces",
      category: "Interiors",
      description: "Comfortable interiors designed for everyday moments.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600",
      elevation: "Thoughtful Interiors",
      planning: "Functional Living Spaces",
      daylight: "Natural Light",
    },
    {
      title: "Modern interiors",
      category: "Interiors",
      description: "An elegant blend of comfort and modern design.",
      image:
        "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1600",
      elevation: "Premium Finishes",
      planning: "Modern Layout",
      daylight: "Bright and Airy Rooms",
    },
  ];

  const categories = ["All Views", "Exterior", "Amenities", "Interiors"];

  const filteredViews =
    activeCategory === "All Views"
      ? views
      : views.filter((item) => item.category === activeCategory);

  const currentView = filteredViews[activeView] || filteredViews[0];

 const changeCategory = (category: string) => {
  setActiveCategory(category);
  setActiveView(0);
};

const changeView = (index: number) => {
  setActiveView(index);
  setNightMode(false);
};

  const nextView = () => {
    setActiveView((prev) => (prev + 1) % filteredViews.length);
    setNightMode(false);
  };

  const previousView = () => {
    setActiveView(
      (prev) => (prev - 1 + filteredViews.length) % filteredViews.length
    );
    setNightMode(false);
  };

  return (
    <main className="bg-[#f8f6ee] text-[#172438]">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-20">

        <p className="text-[#aa8c42] uppercase tracking-[3px] text-[10px] mb-5">
          Aristo Marvel · Home View
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-center mb-12">

          <div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05]">
              Inside
              <span className="block italic text-[#aa8c42]">
                Aristo Marvel.
              </span>
            </h1>

            <p className="text-gray-500 text-sm leading-7 mt-6 max-w-md">
              Start at the façade, look down into the courtyard,
              then step inside the residences.
            </p>

            <a
              href="#gallery"
              className="inline-block mt-7 bg-[#c4a34f] text-[#142337] px-7 py-4 text-[10px] uppercase tracking-wider font-semibold hover:bg-[#d8bd77] transition"
            >
              Explore the gallery ↓
            </a>
          </div>

          <div className="relative">
            <img
              src="/images/home.jpg"
              alt="Aristo Marvel residential building"
              className="w-full h-[270px] md:h-[350px] object-cover border-[5px] border-white shadow-md"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-[#142337]/90 text-white p-4">
              <p className="font-serif text-lg">
                Aristo Marvel
              </p>
              <p className="text-[10px] text-gray-300 mt-1">
                Electronic City · Phase 1
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* PROPERTY WALKTHROUGH */}
     
{/* MAIN GALLERY - LEFT LARGE IMAGE + RIGHT VERTICAL IMAGES */}
<div className="mt-8 grid grid-cols-1 lg:grid-cols-[1.7fr_1fr] gap-5 bg-[#152235]">

  {/* LEFT SIDE - SELECTED LARGE IMAGE */}
  <div className="border border-white/10 overflow-hidden">

    <div className="relative overflow-hidden">

      <img
        src={currentView.image}
        alt={currentView.title}
        className={`w-full h-[350px] md:h-[600px] object-cover transition duration-500 ${
          nightMode ? "brightness-50" : ""
        }`}
      />

      <div className="absolute top-5 left-5 flex gap-2">
        <span className="bg-[#142337]/90 px-4 py-2 text-[10px] uppercase tracking-wider">
          {currentView.category}
        </span>

        <span className="bg-[#142337]/90 px-4 py-2 text-[10px] uppercase tracking-wider">
          {nightMode ? "Night" : "Daylight"}
        </span>
      </div>

      <div className="absolute bottom-5 left-5 right-5 flex flex-wrap justify-between items-end gap-3">

        <button
          onClick={() => setNightMode(!nightMode)}
          className="bg-[#142337]/90 text-white px-4 py-3 text-[10px] hover:bg-[#c5a34e] hover:text-[#142337] transition"
        >
          {nightMode ? "Switch to daylight ☀" : "☾ Switch to after dark"}
        </button>

        <button
          onClick={() => window.open(currentView.image, "_blank")}
          className="bg-[#142337]/90 text-white px-4 py-3 text-[10px] hover:bg-[#c5a34e] hover:text-[#142337] transition"
        >
          Enlarge image ↗
        </button>

      </div>
    </div>

    {/* IMAGE INFORMATION */}
    <div className="p-5 md:p-7">

      <h3 className="font-serif text-2xl md:text-3xl">
        {currentView.title}
      </h3>

      <p className="text-gray-400 text-xs mt-2 leading-6">
        {currentView.description}
      </p>

      <div className="flex items-center gap-3 mt-5">

        <button
          onClick={previousView}
          className="border border-white/20 w-10 h-10 hover:bg-[#c5a34e] hover:text-[#142337] transition"
        >
          ←
        </button>

        <span className="text-[#d5b45b] text-xs">
          {String(activeView + 1).padStart(2, "0")} / {String(filteredViews.length).padStart(2, "0")}
        </span>

        <button
          onClick={nextView}
          className="border border-white/20 w-10 h-10 hover:bg-[#c5a34e] hover:text-[#142337] transition"
        >
          →
        </button>

      </div>

      {/* PROPERTY SPECIFICATIONS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-white/10 mt-6">

        {[
          ["ELEVATION", currentView.elevation],
          ["PLANNING", currentView.planning],
          ["DAYLIGHT", currentView.daylight],
        ].map(([title, value]) => (
          <div
            key={title}
            className="py-4 sm:px-3 border-b sm:border-b-0 sm:border-r border-white/10 first:pl-0"
          >
            <p className="text-[#d5b45b] text-[9px] tracking-widest">
              {title}
            </p>

            <p className="text-sm mt-2 text-gray-200">
              {value}
            </p>
          </div>
        ))}

      </div>
    </div>
  </div>

  {/* RIGHT SIDE - REMAINING IMAGES ONE BY ONE */}
  <div className="flex flex-col gap-4 lg:max-h-[850px] lg:overflow-y-auto lg:pr-2">

    {filteredViews.map((item, index) => (
      <button
        key={item.title}
        onClick={() => changeView(index)}
        className={`group relative text-left border overflow-hidden transition flex-shrink-0 ${
          currentView.title === item.title
            ? "border-[#d5b45b]"
            : "border-white/10 hover:border-[#d5b45b]"
        }`}
      >

        <div className="relative h-[180px] md:h-[220px] overflow-hidden">

          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#101e30]/90 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-4 right-4">

            <p className="font-serif text-lg text-white">
              {item.title}
            </p>

            <p className="text-[#d5b45b] text-[9px] uppercase tracking-widest mt-1">
              {item.category}
            </p>

          </div>

          {currentView.title === item.title && (
            <span className="absolute top-3 right-3 bg-[#c5a34e] text-[#142337] text-[9px] px-3 py-2 uppercase tracking-wider">
              Selected
            </span>
          )}

        </div>

      </button>
    ))}

  </div>

</div>


      {/* FLOOR PLAN PROMOTION */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">

        <div className="grid md:grid-cols-5 bg-[#f1eee4]">

          <div className="md:col-span-3 h-[300px] md:h-[430px]">
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1400"
              alt="Aristo Marvel central courtyard"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="md:col-span-2 p-8 md:p-12 flex flex-col justify-center">

            <p className="text-[#ad9146] text-[10px] uppercase tracking-[3px]">
              Aristo Marvel floor plans
            </p>

            <h2 className="font-serif text-4xl mt-5 leading-tight">
              Find your layout.
            </h2>

            <p className="text-gray-500 text-sm leading-7 mt-5">
              Explore the 2 & 3 BHK residences across A Wing
              and B Wing, and see how both wings are arranged
              around the courtyard.
            </p>

            <a
              href="/features#floorplans"
              className="inline-block mt-7 bg-[#c5a34e] text-[#142337] px-6 py-4 text-[10px] uppercase tracking-widest text-center hover:bg-[#d8bd77] transition"
            >
              Explore floor plans →
            </a>

          </div>

        </div>
      </section>

      {/* ENQUIRY SECTION */}
      <section id="contact" className="bg-[#101e30] text-white py-20">

        <div className="max-w-7xl mx-auto px-6 lg:px-12">

          <p className="text-[#d1b15a] uppercase tracking-[3px] text-[10px]">
            Visit us in Bengaluru
          </p>

          <h2 className="font-serif text-4xl md:text-5xl mt-4">
            Come see it <span className="italic text-[#d5b45b]">for yourself.</span>
          </h2>

          <p className="text-gray-300 text-sm leading-7 mt-5 max-w-lg">
            Request model floor plans, brochures, or a guided
            walkthrough at Electronic City Phase 1.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">

            <a
              href="mailto:info@aakruthi.com"
              className="bg-[#c5a34e] text-[#142337] px-7 py-4 text-[10px] uppercase tracking-widest hover:bg-[#d8bd77] transition"
            >
              Enquire now →
            </a>

            <a
              href="#gallery"
              className="border border-white/30 px-7 py-4 text-[10px] uppercase tracking-widest hover:bg-white hover:text-[#142337] transition"
            >
              Home views ↗
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}

export default HomeView;
