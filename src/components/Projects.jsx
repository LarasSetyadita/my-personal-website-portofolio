
import { useEffect, useRef, useState } from "react";

const projects = [
  {
    number: "01",
    title: "Simple ETL Pipeline",
    role: "Data Analyst",
    category: "Data Engineering",
    description:
      "Built an ETL pipeline to scrape, clean, transform, and store e-commerce product data in CSV, Google Sheets, and PostgreSQL.",
    date: "May 2025",
    image: "/images/etl-pipline.png",
    link: "https://github.com/LarasSetyadita/Final-Project-Building-a-Simple-ETL-Pipeline.git",
  },
  {
    number: "02",
    title: "Sales Demand Revenue Analysis",
    role: "Data Analyst",
    category: "Data Analytics",
    description:
      "Analyzed sales data using Python and Power BI to identify trends, product performance, regional demand, and revenue insights for business strategy.",
    date: "December 2025",
    image: "/images/dashboard sales data analysis.png",
    link: "https://github.com/LarasSetyadita/sales-demand-revenue-analysis.git",
  },
  {
    number: "03",
    title: "Bank Transaction Clustering and Classification",
    role: "Data Analyst · ML Engineer",
    category: "Machine Learning",
    description:
      "Built a machine learning model to explore banking transaction patterns and segment customers based on their transaction behavior.",
    date: "May 2025",
    image: "/images/clustering.jpeg",
    link: "https://github.com/LarasSetyadita/Bank-Transaction-Data-Clustering-and-Classification.git",
  },
  {
    number: "04",
    title: "MindGarden",
    role: "Machine Learning Engineer",
    category: "AI Application",
    description:
      "A mobile application designed to support users' self-healing journey through personalized AI responses and calming visuals.",
    date: "March 2025 – June 2025",
    image: "/images/Pekan IT - TryHard - Mind Garden - Slide Deck.png",
    link: "https://github.com/MindGardenApp",
  },
  {
    number: "05",
    title: "Foodinary",
    role: "Project Manager · ML Engineer",
    category: "AI Application",
    description:
      "Developed a web-based platform featuring machine learning-based image recognition to identify Indonesian traditional recipes.",
    date: "February 2025 – June 2025",
    image: "/images/foodinary.png",
    link: "https://github.com/foodinary-project",
  },
  {
    number: "06",
    title: "Mental Health Risk Prediction",
    role: "ML Engineer · Data Analyst",
    category: "Predictive Analytics",
    description:
      "Developed a machine learning model to predict mental health risk using psychological and lifestyle factors, with Random Forest delivering the best performance.",
    date: "May 2025",
    image: "/images/prediksi resiko penyakit mental.png",
    link: "https://github.com/LarasSetyadita/Project-Pertama-Machine-Learning-Terapan-Predictive-Analytics.git",
  },
];

const displayedProjects = projects.slice(0, 10);

function Projects() {
  const [activeIndex, setActiveIndex] = useState(0);
  const thumbnailContainerRef = useRef(null);

  const activeProject = displayedProjects[activeIndex];
  const totalProjects = displayedProjects.length;

  // Keep selected thumbnail visible
  useEffect(() => {
    const container = thumbnailContainerRef.current;
    const selected = container?.querySelector(
      `[data-index="${activeIndex}"]`
    );

    if (selected) {
      const containerRect = container.getBoundingClientRect();
      const selectedRect = selected.getBoundingClientRect();

      if (
        selectedRect.left < containerRect.left ||
        selectedRect.right > containerRect.right
      ) {
        selected.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
          inline: "nearest",
        });
      }
    }
  }, [activeIndex]);

  const previousProject = () => {
    setActiveIndex((prev) => (prev - 1 + totalProjects) % totalProjects);
  };

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % totalProjects);
  };

  if (totalProjects === 0) return null;

  return (
    <section
      id="project"
      className="scroll-mt-10 bg-[#FAF8F3] px-5 py-16 sm:px-8 lg:px-12 lg:py-20"
    >
      <div className="reveal mx-auto max-w-7xl">

        {/* SECTION HEADING */}
        <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#B77E23]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#4F6B52]">
                Selected Works
              </span>
            </div>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#243027] sm:text-4xl lg:text-5xl">
              Things I've{" "}
              <span className="font-medium italic text-[#6F856B]">
                Worked On.
              </span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-6 text-[#243027]/55 sm:text-right">
            A collection of projects, experiments, and ideas
            I've brought to life.
          </p>
        </div>

        {/* PROJECT CARD */}
        <div className="overflow-hidden rounded-2xl border border-[#243027]/10 bg-[#EDF1E7]/60 p-4 sm:p-6 lg:p-8">

          <div className="grid items-center gap-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">

            {/* IMAGE */}
            <div className="group relative overflow-hidden rounded-xl bg-[#243027]/5">
              <img
                key={activeProject.image}
                src={activeProject.image}
                alt={activeProject.title}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
              />

              <span className="absolute left-3 top-3 rounded-lg border border-white/30 bg-[#243027]/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white backdrop-blur-sm">
                Project {activeProject.number}
              </span>

              {/* NAVIGATION */}
              {totalProjects > 1 && (
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <button
                    onClick={previousProject}
                    aria-label="Previous project"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF8F3]/90 text-[#243027] shadow-sm transition-all hover:bg-[#4F6B52] hover:text-white"
                  >
                    ←
                  </button>

                  <button
                    onClick={nextProject}
                    aria-label="Next project"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF8F3]/90 text-[#243027] shadow-sm transition-all hover:bg-[#4F6B52] hover:text-white"
                  >
                    →
                  </button>
                </div>
              )}
            </div>

            {/* DETAILS */}
            <div className="flex flex-col justify-center">

              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#4F6B52]/10 px-3 py-1 text-[10px] font-semibold text-[#4F6B52]">
                  {activeProject.category}
                </span>

                <span className="text-[11px] text-[#243027]/45">
                  {activeProject.date}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold leading-tight text-[#243027] sm:text-3xl">
                {activeProject.title}
              </h3>

              <p className="mt-3 text-xs font-semibold tracking-wide text-[#6F856B]">
                {activeProject.role}
              </p>

              <p className="mt-4 text-sm leading-7 text-[#243027]/65">
                {activeProject.description}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={activeProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#4F6B52] px-5 py-3 text-xs font-semibold text-[#FAF8F3] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#243027]"
                >
                  View Source Code
                  <span>↗</span>
                </a>

                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-[#243027]/35">
                  {activeProject.number} / {String(totalProjects).padStart(2, "0")}
                </span>
              </div>

            </div>
          </div>

          {/* THUMBNAILS */}
          {totalProjects > 1 && (
            <div className="mt-8 border-t border-[#243027]/10 pt-6">

              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4F6B52]">
                    Explore More
                  </p>
                  <p className="mt-1 text-xs text-[#243027]/45">
                    Select a project to preview
                  </p>
                </div>

                <span className="text-[10px] tabular-nums text-[#243027]/40">
                  {String(totalProjects).padStart(2, "0")} Projects
                </span>
              </div>

              <div
                ref={thumbnailContainerRef}
                className="flex gap-3 overflow-x-auto scroll-smooth pb-2 [scrollbar-width:thin] [scrollbar-color:#6F856B_transparent]"
              >
                {displayedProjects.map((project, index) => (
                  <button
                    key={project.number}
                    data-index={index}
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Show ${project.title}`}
                    aria-pressed={activeIndex === index}
                    className={`group w-28 shrink-0 text-left transition-all duration-300 sm:w-32 ${
                      activeIndex === index
                        ? "opacity-100"
                        : "opacity-55 hover:opacity-100"
                    }`}
                  >
                    <div
                      className={`overflow-hidden rounded-lg border-2 transition-all duration-300 ${
                        activeIndex === index
                          ? "border-[#4F6B52]"
                          : "border-transparent group-hover:border-[#6F856B]/50"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <p
                      className={`mt-2 line-clamp-2 text-[10px] font-semibold leading-4 ${
                        activeIndex === index
                          ? "text-[#4F6B52]"
                          : "text-[#243027]/55"
                      }`}
                    >
                      {project.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default Projects;
