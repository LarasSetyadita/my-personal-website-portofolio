
/* =========================================================
   EDUCATION DATA
========================================================= */

const education = [
    {
      institution: "Universitas Negeri Yogyakarta",
      degree: "Bachelor's Degree in Information Technology",
      faculty: "Faculty of Engineering",
      period: "August 2022 – August 2026",
      gpa: "3.87 / 4.00",
      status: "Graduated",
      logo: "/images/logo-uny.png",
    },
  ];
  
  /* =========================================================
     EDUCATION COMPONENT
  ========================================================= */
  
  function Education() {
    return (
      <section
        id="education"
        className="bg-[#FAF8F3] px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
      >
        <div className="mx-auto max-w-7xl">
  
          {/* SECTION HEADER */}
          <div className="reveal mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-[#4F6B52]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#4F6B52]">
                  Academic Background
                </span>
              </div>
  
              <h2 className="font-display text-3xl font-medium text-[#243027] sm:text-4xl lg:text-5xl">
                My <span className="italic text-[#6F856B]">Education.</span>
              </h2>
            </div>
  
            <p className="max-w-xs text-sm leading-5 text-[#243027]/60 sm:text-right">
              The academic foundation behind my knowledge, skills, and growth.
            </p>
          </div>
  
          {/* EDUCATION CARD */}
          <div className="space-y-3">
            {education.map((item) => (
              <article
                key={item.institution}
                className="reveal group relative overflow-hidden rounded-xl border border-[#243027]/10 bg-[#EDF1E7]/60 p-5 transition-all duration-300 hover:border-[#6F856B]/40 hover:bg-[#EDF1E7] hover:shadow-[0_8px_22px_rgba(36,48,39,0.06)] sm:p-6"
              >
  
                {/* ABSTRACT DECORATION */}
                <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 opacity-50 transition-transform duration-500 group-hover:rotate-12">
                  <div className="absolute right-0 top-0 h-28 w-28 rounded-[40%] border border-[#6F856B]/30 rotate-12" />
                  <div className="absolute right-5 top-5 h-28 w-28 rounded-[40%] border border-[#B77E23]/25 -rotate-12" />
                  <div className="absolute right-10 top-10 h-28 w-28 rounded-[40%] border border-[#6F856B]/20 rotate-12" />
                </div>
  
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
  
                  {/* UNIVERSITY LOGO */}
                  <div className="flex h-[76px] w-[76px] shrink-0 items-center justify-center rounded-full border border-[#4F6B52]/10 bg-[#FAF8F3] p-3.5 shadow-sm">
                    <img
                      src={item.logo}
                      alt={`${item.institution} logo`}
                      className="h-full w-full object-contain"
                    />
                  </div>
  
                  {/* EDUCATION INFORMATION */}
                  <div className="min-w-0 flex-1">
  
                    {/* STATUS & PERIOD */}
                    <div className="mb-3 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#4F6B52]/10 px-3 py-1 text-[10px] font-semibold text-[#4F6B52]">
                        {item.status}
                      </span>
  
                      <span className="rounded-full border border-[#4F6B52]/15 bg-[#FAF8F3]/70 px-3 py-1 text-[10px] font-medium text-[#243027]/60">
                        {item.period}
                      </span>
                    </div>
  
                    {/* UNIVERSITY NAME */}
                    <h3 className="font-display text-xl font-semibold leading-tight text-[#243027] transition-colors group-hover:text-[#4F6B52] sm:text-2xl">
                      {item.institution}
                    </h3>
  
                    {/* DEGREE */}
                    <p className="mt-2 text-sm font-semibold leading-5 text-[#4F6B52] sm:text-base">
                      {item.degree}
                    </p>
  
                    {/* FACULTY */}
                    <p className="mt-1 text-xs text-[#243027]/60 sm:text-sm">
                      {item.faculty}
                    </p>
                  </div>
  
                  {/* GPA */}
                  <div className="flex shrink-0 items-center gap-3 rounded-xl border border-[#4F6B52]/10 bg-[#FAF8F3] px-4 py-3 sm:min-w-[145px] sm:flex-col sm:items-start sm:gap-1 sm:px-5 sm:py-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4F6B52]/10 text-[#4F6B52]">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 15l-2 5 2-1.5 2 1.5-2-5Z" />
                        <circle cx="12" cy="9" r="6" />
                        <path d="m9.5 9 1.5 1.5 3.5-3.5" />
                      </svg>
                    </span>
  
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6F856B]">
                        GPA
                      </p>
  
                      <p className="font-display text-xl font-bold tabular-nums text-[#243027]">
                        {item.gpa}
                      </p>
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
  
  export default Education;
  