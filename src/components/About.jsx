
function About() {
  return (
    <section
      id="about"
      className="scroll-mt-10 bg-[#FAF8F3] px-5 py-14 sm:px-8 lg:px-12 lg:py-16"
    >
      <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#243027]/10 bg-[#EDF1E7]/70 px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">

        {/* ABSTRACT DECORATION */}
        <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 opacity-40">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full border border-[#6F856B]/30" />
          <div className="absolute right-8 top-8 h-48 w-48 rounded-full border border-[#B77E23]/25" />
          <div className="absolute right-16 top-16 h-48 w-48 rounded-full border border-[#6F856B]/20" />
        </div>

        <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">

          {/* IMAGE */}
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="absolute -bottom-3 -left-3 h-28 w-28 rounded-2xl border border-[#B77E23]/35" />

            <div className="relative overflow-hidden rounded-2xl border border-[#4F6B52]/15 bg-[#FAF8F3] p-2 shadow-[0_10px_30px_rgba(36,48,39,0.08)]">
              <img
                src="/images/about_me_1.jpg"
                alt="Portrait of Dwi Laras Setyadita"
                loading="lazy"
                decoding="async"
                className="aspect-[4/4.5] w-full rounded-xl object-cover"
              />
            </div>


          </div>

          {/* CONTENT */}
          <div className="space-y-5">

            {/* HEADER */}
            <div>
              <div className="mb-2 flex items-center gap-3">
                <span className="h-[2px] w-8 rounded-full bg-[#4F6B52]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#4F6B52]">
                  Get to Know Me
                </span>
              </div>

              <h2 className="font-display text-3xl font-medium text-[#243027] sm:text-4xl lg:text-5xl">
                About <span className="italic text-[#6F856B]">Me.</span>
              </h2>
            </div>

            {/* DESCRIPTION */}
            <div className="space-y-4 text-sm leading-[1.8] text-[#243027]/75 sm:text-base">

              <p>
                I am{" "}
                <span className="font-semibold text-[#243027]">
                  Dwi Laras Setyadita
                </span>
                , an Information Technology graduate with a strong
                passion for{" "}
                <span className="font-semibold text-[#4F6B52]">
                  data analysis
                </span>{" "}
                and{" "}
                <span className="font-semibold text-[#4F6B52]">
                  machine learning
                </span>
                .
              </p>

              <p>
                I completed the Coding Camp powered by DBS Foundation
                as a{" "}
                <span className="font-semibold text-[#243027]">
                  Top 10% Distinction Graduate
                </span>
                , and I actively take part in competitions and projects
                — both individually and as part of a team.
              </p>

            </div>

            {/* ROLES */}
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full border border-[#4F6B52]/20 bg-[#FAF8F3] px-4 py-2 text-xs font-semibold text-[#4F6B52] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4F6B52] hover:text-[#FAF8F3] sm:text-sm">
                Data Analyst
              </span>

              <span className="rounded-full border border-[#4F6B52]/20 bg-[#FAF8F3] px-4 py-2 text-xs font-semibold text-[#4F6B52] transition-all duration-300 hover:-translate-y-1 hover:bg-[#4F6B52] hover:text-[#FAF8F3] sm:text-sm">
                Machine Learning Engineer
              </span>
            </div>

            {/* BOTTOM ACCENT */}
            <div className="flex items-center gap-2 pt-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B77E23]" />
              <span className="text-[10px] font-medium tracking-wide text-[#243027]/50">
                Turning data into meaningful insights.
              </span>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
