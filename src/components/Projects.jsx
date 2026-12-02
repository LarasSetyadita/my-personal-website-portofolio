const projects = [
  {
    title: "Simple ETL Pipline",
    role: "Data Analyst",
    description:
      "Built an ETL pipeline to scrape, clean, transform, and store e-commerce product data in CSV, Google Sheets, and PostgreSQL.",
    date: "May 2025",
    image: "/public/images/etl-pipline.png",
    link: "https://github.com/LarasSetyadita/my-personal-website-portofolio.git",
  },
  {
    title: "Sales Demand Revenue Analisis",
    role: "Data Analyst",
    description:
      "Analyzed sales data using Python and Power BI to identify trends, product performance, regional demand, and revenue insights for business strategy.",
    date: "December 2025",
    image: "/images/dashboard sales data analysis.png",
    link: "https://github.com/LarasSetyadita/sales-demand-revenue-analysis.git",
  },
  {
    title: "Bank Transaction Clustering and Classification",
    role: "Data Analyst . Machine Learning Engineer",
    description:
      "Built a K-Means clustering model to segment banking customers based on their transaction behavior.",
    date: "May 2025",
    image: "/images/clustering.jpeg",
    link: "https://github.com/LarasSetyadita/Bank-Transaction-Data-Clustering-and-Classification.git",
  },
  {
    title: "MindGarden",
    role: "Machine Learning Engineer",
    description:
      "A mobile app that supports users' self-healing with personalized generative-AI responses and calming visuals.",
    date: "March 2025 – June 2025",
    image: "/images/Pekan IT - TryHard - Mind Garden - Slide Deck.png",
    link: "https://github.com/MindGardenApp",
  },
  {
    title: "Foodinary",
    role: "Project Manager . Machine Learning Engineer",
    description:
      "Developed a web-based platform featuring machine learning-based image recognition to identify Indonesian traditional recipes.",
    date: "February 2025 – June 2025",
    image: "/images/foodinary.png",
    link: "https://github.com/foodinary-project",
  },
  {
    title: "Prediksi Resiko Penyakit Mental",
    role: "Machine Learning Engineer . Data Analyst",
    description:
      "Develops a machine learning model to predict mental health risk using psychological and lifestyle factors, with Random Forest delivering the best performance.",
    date: "May 2025",
    image: "/images/prediksi resiko penyakit mental.png",
    link: "https://github.com/LarasSetyadita/Project-Pertama-Machine-Learning-Terapan-Predictive-Analytics.git",
  },

];

function Projects() {
  return (
    <section
      id="project"
      className="relative px-5 py-24 sm:px-8 lg:px-12"
    >


      <div className=" reveal relative z-10 mx-auto max-w-7xl">

        {/* Section Header */}
        <div className="reveal mb-12 max-w-2xl">
          <h2 className="mb-3 font-display text-4xl font-extrabold text-[#243027] sm:text-5xl lg:text-6xl">
            Project
          </h2>

          <p className="text-base text-[#243027]/80 sm:text-lg">
            Little creations that started as ideas and ended up as
            something I'm proud of.
          </p>
        </div>

        {/* Project Cards */}
        <div className=" grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3">

          {projects.map((project) => (
            <article
              key={project.title}
              className="reveal card-hover overflow-hidden rounded-3xl bg-white/100"
            >

              {/* Project Image */}
              <img
                src={project.image}
                alt={`Screenshot of the ${project.title} project`}
                className="aspect-[16/8] w-full object-cover"
              />

              {/* Project Information */}
              <div className="space-y-2 p-5">

                <h3 className="font-display text-xl font-bold text-[#243027]">
                  {project.title}
                </h3>

                <p className="text-sm font-semibold text-[#4F6B52]">
                  {project.role}
                </p>

                <p className="text-sm text-[#243027]/80">
                  {project.description}
                </p>

                <p className="pt-1 text-xs font-semibold text-[#243027]/60">
                  {project.date}
                </p>

                <a
                  href={project.link}
                  className="mt-2 inline-block rounded-xl bg-[#4F6B52] px-4 py-2 text-sm font-bold text-[#FAF8F3] transition-colors hover:bg-[#243027]"
                >
                  Source Code
                </a>

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Projects;

