
import { useState } from "react";
import {
  Languages,
  BarChart3,
  BrainCircuit,
  Database,
  ArrowUpRight,
  Award,
  X,
  ExternalLink,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const languages = [
  {
    name: "Bahasa Indonesia",
    level: "Native",
    description: "Native proficiency",
    accent: "bg-[#4F6B52]",
  },
  {
    name: "English",
    level: "Professional Working",
    description: "Professional working proficiency",
    accent: "bg-[#6F856B]",
  },
  {
    name: "Arabic",
    level: "Basic",
    description: "Basic communication",
    accent: "bg-[#243027]",
  },
];

const hardSkills = [
  {
    number: "01",
    title: "Data Analysis",
    subtitle: "Turning data into meaningful insights",
    description:
      "Experienced in collecting, cleaning, processing, and analyzing data to discover patterns and support data-driven decisions.",
    icon: BarChart3,
    accent: "bg-[#EDF1E7]",
    certificates: [
      {
        name: "BNSP Data Analyst",
        issuer: "BNSP",
        year: "2025",
        link: "https://drive.google.com/file/d/1wPtTWHBH-ohWHaTXC4uhFSvA6zB0U2wU/view?usp=sharing",
      },
      {
        name: "Data Analysis with Python",
        issuer: "Dicoding",
        year: "2025",
        link: "https://drive.google.com/file/d/1DLhbJkI9SoyJCkAZcBgCV2oaWdfxQwP-/view?usp=sharing",
      },

    ],
  },
  {
    number: "02",
    title: "Machine Learning",
    subtitle: "Building intelligent solutions",
    description:
      "Familiar with developing machine learning models, performing data preprocessing, model evaluation, and applying algorithms to solve real-world problems.",
    icon: BrainCircuit,
    accent: "bg-[#FAF8F3]",
    certificates: [
      {
        name: "Machine Learning Terapan",
        issuer: "Dicoding",
        year: "2025",
        link: "https://drive.google.com/file/d/1x2cz4o1g-kmxeuhMomelBNi8POi-E3DJ/view?usp=sharing",
      },
      {
        name: "DBS Coding Camp",
        issuer: "DBS Foundation",
        year: "2025",
        link: "https://drive.google.com/file/d/1rFCE1rsae3ror1C37FvmgzsyFzWiu3it/view?usp=sharing",
      },
    ],
  },
  {
    number: "03",
    title: "Database",
    subtitle: "Managing structured information",
    description:
      "Able to work with relational databases, write SQL queries, manage data, and retrieve information for analytical purposes.",
    icon: Database,
    accent: "bg-[#EDF1E7]",
    certificates: [
      {
        name: "Belajar Dasar Structured Query Language (SQL)",
        issuer: "Dicoding",
        year: "2025",
        link: "https://drive.google.com/file/d/1uwp2bRn8x2KpkXY-SqaJCAIQ-eOm-TZS/view?usp=sharing",
      },
    ],
  },
];

const tools = [
  { name: "Python", image: "/images/tools/python.png" },
  { name: "Pandas", image: "/images/tools/pandas.png" },
  { name: "NumPy", image: "/images/tools/numpy.png" },
  { name: "Matplotlib", image: "/images/tools/matplotlib.png" },
  { name: "SQL", image: "/images/tools/sql.png" },
  { name: "Power BI", image: "/images/tools/powerbi.png" },
  { name: "TensorFlow", image: "/images/tools/tensorflow.png" },
  { name: "React", image: "/images/tools/react.png" },
  { name: "Google Colab", image: "/images/tools/googlecolab.png" },
  { name: "GitHub", image: "/images/tools/github.png" },
];

export default function Skills() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#FAF8F3] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADER */}
        <div className="mb-14 grid gap-5 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 rounded-full bg-[#4F6B52]" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#4F6B52]">
                What I Can Do
              </span>
            </div>

            <h2 className="font-display text-4xl font-medium leading-tight tracking-tight text-[#243027] sm:text-5xl lg:text-6xl">
              Skills &{" "}
              <span className="italic text-[#6F856B]">Expertise.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-[#243027]/65 md:text-right">
            A combination of analytical thinking, technical knowledge, and
            curiosity to transform data into meaningful solutions.
          </p>
        </div>

        {/* LANGUAGES */}
        <div className="mb-16">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF1E7] text-[#4F6B52]">
              <Languages size={19} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#243027]">
                Languages
              </h3>
              <p className="text-xs text-[#243027]/50">
                Communication & proficiency
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {languages.map((language, index) => (
              <div
                key={language.name}
                className="group relative overflow-hidden rounded-2xl border border-[#243027]/10 bg-[#EDF1E7] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#6F856B]/50 hover:shadow-[0_12px_30px_rgba(36,48,39,0.08)]"
              >
                <div className="absolute -right-5 -top-7 h-24 w-24 rounded-full bg-[#6F856B]/10 transition-transform duration-500 group-hover:scale-150" />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="mb-2 text-base font-semibold text-[#243027]">
                      {language.name}
                    </p>
                    <p className="text-xs text-[#243027]/55">
                      {language.description}
                    </p>
                  </div>

                  <span className="text-xs font-medium text-[#6F856B]">
                    0{index + 1}
                  </span>
                </div>

                <div className="relative mt-6 flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#243027]/60">
                    Proficiency
                  </span>
                  <span className="text-xs font-semibold text-[#243027]">
                    {language.level}
                  </span>
                </div>

                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#243027]/10">
                  <div
                    className={`h-full rounded-full ${language.accent}`}
                    style={{
                      width:
                        language.level === "Native"
                          ? "100%"
                          : language.level === "Professional Working"
                          ? "85%"
                          : "40%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HARD SKILLS */}
        <div className="mb-16">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4F6B52] text-[#FAF8F3]">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[#243027]">
                  Hard Skills
                </h3>
                <p className="text-xs text-[#243027]/50">
                  Technical knowledge & capabilities
                </p>
              </div>
            </div>

            <span className="hidden text-xs font-medium uppercase tracking-widest text-[#6F856B] sm:block">
              Explore my skills ↘
            </span>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {hardSkills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div
                  key={skill.number}
                  className={`group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-[#243027]/10 ${skill.accent} p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6F856B]/50 hover:shadow-[0_16px_35px_rgba(36,48,39,0.10)]`}
                >
                  {/* Decorative elements */}
                  <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full border border-[#6F856B]/20 transition-transform duration-500 group-hover:scale-125" />
                  <div className="absolute -right-5 -top-5 h-24 w-24 rounded-full bg-[#6F856B]/10 transition-transform duration-500 group-hover:scale-125" />

                  <div className="relative mb-8 flex items-start justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4F6B52] text-[#FAF8F3] transition-all duration-300 group-hover:rotate-[-6deg] group-hover:scale-110">
                      <Icon size={25} strokeWidth={1.6} />
                    </div>

                    <span className="font-display text-4xl font-medium text-[#6F856B]/35">
                      {skill.number}
                    </span>
                  </div>

                  <div className="relative flex-1">
                    <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6F856B]">
                      {skill.subtitle}
                    </p>

                    <h4 className="mb-3 text-2xl font-semibold tracking-tight text-[#243027]">
                      {skill.title}
                    </h4>

                    <p className="text-sm leading-6 text-[#243027]/65">
                      {skill.description}
                    </p>
                  </div>

                  <div className="relative mt-8 border-t border-[#243027]/10 pt-5">
                    <button
                      onClick={() => setSelectedSkill(skill)}
                      className="flex w-full items-center justify-between text-sm font-semibold text-[#4F6B52] transition-colors hover:text-[#243027]"
                    >
                      <span className="flex items-center gap-2">
                        <Award size={17} />
                        View Certificates
                        <span className="text-xs text-[#6F856B]">
                          ({skill.certificates.length})
                        </span>
                      </span>

                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4F6B52]/10 transition-all duration-300 group-hover:bg-[#4F6B52] group-hover:text-[#FAF8F3]">
                        <ArrowUpRight size={17} />
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* TOOLS */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EDF1E7] text-[#4F6B52]">
              <Database size={18} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[#243027]">
                Tools & Technologies
              </h3>
              <p className="text-xs text-[#243027]/50">
                Technologies I work with
              </p>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border-y border-[#243027]/10 py-7">
            <div className="tools-marquee flex w-max items-center gap-5 hover:[animation-play-state:paused]">
              {[...tools, ...tools].map((tool, index) => (
                <div
                  key={`${tool.name}-${index}`}
                  className="group flex min-w-[125px] items-center gap-3 rounded-full border border-[#243027]/10 bg-[#EDF1E7]/70 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#6F856B]/50 hover:bg-[#EDF1E7] hover:shadow-md"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F3] p-1.5">
                    <img
                      src={tool.image}
                      alt={tool.name}
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <span className="whitespace-nowrap text-xs font-semibold text-[#243027]">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* CERTIFICATE MODAL */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#243027]/70 px-4 py-8 backdrop-blur-sm"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[#6F856B]/30 bg-[#FAF8F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="relative overflow-hidden rounded-t-2xl bg-[#243027] px-6 py-7 text-[#FAF8F3] sm:px-8">
              <div className="absolute -right-8 -top-14 h-40 w-40 rounded-full border border-[#EDF1E7]/15" />
              <div className="absolute -right-2 -top-8 h-28 w-28 rounded-full bg-[#6F856B]/20" />

              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute right-5 top-5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF8F3]/20 text-[#FAF8F3] transition-all hover:rotate-90 hover:bg-[#FAF8F3] hover:text-[#243027]"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>

              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#4F6B52] text-[#FAF8F3]">
                  <Award size={23} />
                </div>

                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B9C9B2]">
                  Certifications
                </p>

                <h3 className="font-display text-3xl font-medium">
                  {selectedSkill.title}
                </h3>

                <p className="mt-2 text-sm text-[#FAF8F3]/60">
                  Certificates and learning achievements
                </p>
              </div>
            </div>

            {/* Modal content */}
            <div className="max-h-[55vh] space-y-3 overflow-y-auto p-5 sm:p-7">
              {selectedSkill.certificates.map((certificate, index) => (
                <div
                  key={certificate.name}
                  className="group rounded-xl border border-[#243027]/10 bg-[#EDF1E7]/60 p-4 transition-all duration-300 hover:border-[#6F856B]/50 hover:bg-[#EDF1E7] hover:shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#4F6B52] text-[#FAF8F3] transition-transform duration-300 group-hover:scale-105">
                      <Award size={20} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center gap-2">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6F856B]">
                          Certificate 0{index + 1}
                        </span>
                        <CheckCircle2 size={13} className="text-[#4F6B52]" />
                      </div>

                      <h4 className="text-sm font-semibold leading-5 text-[#243027]">
                        {certificate.name}
                      </h4>

                      <p className="mt-1 text-xs text-[#243027]/55">
                        {certificate.issuer} · {certificate.year}
                      </p>

                      <a
                        href={certificate.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#4F6B52] transition-colors hover:text-[#243027]"
                      >
                        View Certificate
                        <ExternalLink size={13} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal footer */}
            <div className="flex items-center justify-between rounded-b-2xl border-t border-[#243027]/10 bg-[#EDF1E7]/50 px-5 py-4 sm:px-7">
              <span className="text-xs text-[#243027]/50">
                {selectedSkill.certificates.length} certificate(s)
              </span>

              <button
                onClick={() => setSelectedSkill(null)}
                className="rounded-full bg-[#4F6B52] px-5 py-2.5 text-xs font-semibold text-[#FAF8F3] transition-all hover:bg-[#243027]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
