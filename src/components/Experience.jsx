
import {
  BriefcaseBusiness,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const experiences = [
  {
    id: 1,
    role: "Data Analyst",
    company: "PT Bank Syariah Indonesia (Persero) Tbk",
    location: "Central Jakarta, Indonesia",
    type: "MagangHub",
    period: "November 2026 – Present",
    description:
      "Contribute to data collection, processing, and visualization initiatives to support business analysis and management decision-making, with a focus on customer feedback analysis and project performance monitoring.",
    responsibilities: [
      "Collect and scrape customer app reviews from Google Play Store and Apple App Store to compile user feedback data for further analysis.",
      "Develop an automated data transformation workflow using Excel and Power Query to process and consolidate weekly project tracking data, including Plan and Actual progress across activities.",
      "Integrate transformed Excel data into Power BI to develop interactive dashboards that provide management with insights into project progress, performance metrics, and Plan vs. Actual comparisons.",
    ],
    tools: ["Python", "Power BI", "Excel", "Power Query"],
  },
  {
    id: 2,
    role: "Data & Statistics Intern",
    company: "Yogyakarta City Health Office",
    location: "Yogyakarta, Indonesia",
    type: "Internship",
    period: "November 2025 – January 2026",
    description:
      "Supported data analysis and visualization initiatives to improve healthcare data management and provide insights for more effective public service planning and decision-making.",
    responsibilities: [
      "Cleaned and analyzed BPJS PBI (Contribution Assistance Recipient) patient data using PostgreSQL to identify approximately 60,000 active patients from a dataset of over 80,000 records.",
    ],
    tools: ["PostgreSQL", "Microsoft Excel", "Power BI", "Data Visualization"],
  },
];

function Experience() {
  return (
    <section
      id="experience"
      className="bg-[#FAF8F3] px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="reveal mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 flex items-center gap-3">
              <span className="h-[2px] w-8 rounded-full bg-[#4F6B52]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#4F6B52]">
                Where I've Worked
              </span>
            </div>

            <h2 className="font-display text-3xl font-medium text-[#243027] sm:text-4xl lg:text-5xl">
              Work <span className="italic text-[#6F856B]">Experience.</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm leading-5 text-[#243027]/60 sm:text-right">
            My professional journey and contributions through data-driven
            solutions.
          </p>
        </div>

        {/* EXPERIENCE CARDS */}
        <div className="space-y-3">
          {experiences.map((experience, index) => (
            <article
              key={experience.id}
              className="reveal group relative overflow-hidden rounded-xl border border-[#243027]/10 bg-[#EDF1E7]/60 p-4 transition-all duration-300 hover:border-[#6F856B]/40 hover:bg-[#EDF1E7] hover:shadow-[0_8px_22px_rgba(36,48,39,0.06)] sm:p-5"
            >
              {/* DECORATIVE OVAL */}
              <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-full border border-[#6F856B]/15 transition-transform duration-500 group-hover:scale-125" />

              <div className="relative">

                {/* CARD TOP */}
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4F6B52] text-[#FAF8F3]">
                      <BriefcaseBusiness size={14} />
                    </span>

                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4F6B52]">
                      Experience 0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#4F6B52]/15 bg-[#FAF8F3] px-3 py-1 text-[10px] font-semibold text-[#4F6B52]">
                      {experience.type}
                    </span>

                    <span className="rounded-full bg-[#4F6B52]/10 px-3 py-1 text-[10px] font-medium text-[#4F6B52]">
                      {experience.period}
                    </span>
                  </div>
                </div>

                {/* TWO COLUMN CONTENT */}
                <div className="grid gap-5 lg:grid-cols-[0.5fr_1.5fr] lg:gap-8">

                  {/* LEFT: JOB INFORMATION */}
                  <div className="lg:border-r lg:border-[#243027]/10 lg:pr-7">
                    <h3 className="font-display text-xl font-semibold leading-tight text-[#243027] transition-colors group-hover:text-[#4F6B52] sm:text-2xl">
                      {experience.role}
                    </h3>

                    <p className="mt-2 text-base font-semibold leading-5 text-[#4F6B52]">
                      {experience.company}
                    </p>

                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[#243027]/50">
                      <MapPin size={13} />
                      {experience.location}
                    </p>

                    {/* TOOLS */}
                    <div className="mt-5">
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6F856B]">
                        Tools & Technologies
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {experience.tools.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-full border border-[#4F6B52]/15 bg-[#FAF8F3] px-2.5 py-1 text-[10px] font-medium text-[#4F6B52] transition-colors hover:bg-[#4F6B52] hover:text-[#FAF8F3]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: DESCRIPTION & RESPONSIBILITIES */}
                  <div>
                    <div className="mb-4">
                      <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#6F856B]">
                        Overview
                      </p>

                      <p className="text-sm leading-[1.65] text-[#243027]/70">
                        {experience.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#243027]">
                        <CheckCircle2 size={14} className="text-[#4F6B52]" />
                        Key Responsibilities
                      </h4>

                      <ul className="space-y-2">
                        {experience.responsibilities.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 text-sm leading-[1.65] text-[#243027]/70"
                          >
                            <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#4F6B52]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Experience;
