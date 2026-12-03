
const awards = [
  {
    number: "01",
    category: "Competition",
    title: "2nd Honorable Mention",
    event: "UNITY 13 Software Development Competition",
    type: "Team Achievement",
    certificate: "https://drive.google.com/file/d/1i7Rh7WA05ie6BJ9PM2jqBemOlxfBAC59/view?usp=sharing",
    decoration: "/images/Ellipse 10.png",
  },
  {
    number: "02",
    category: "Competition",
    title: "2nd Place Winner",
    event: "PEKAN IT UNSIKA Software Development Competition",
    type: "Team Achievement",
    certificate: "https://drive.google.com/file/d/1s3setPleq2emdhhbs5aoCFFvWn-Tt25a/view?usp=sharing",
    decoration: "/images/Ellipse 3.png",
  },
  {
    number: "03",
    category: "Learning Achievement",
    title: "Distinction Graduate",
    event: "Coding Camp powered by DBS Foundation",
    type: "Top 10% Graduate",
    certificate: "https://drive.google.com/file/d/1rFCE1rsae3ror1C37FvmgzsyFzWiu3it/view?usp=sharing",
    decoration: "/images/Ellipse 10.png",
  },
];

function Awards() {
  return (
    <section
      id="awards"
      className="scroll-mt-4 px-5 py-10 sm:px-8 sm:py-12 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="reveal mb-7 flex flex-col justify-between gap-3 sm:mb-9 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-[#4F6B52]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#4F6B52]">
                Milestones
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#243027] sm:text-4xl lg:text-5xl">
              Awards <span className="font-medium italic text-[#6F856B]">&</span> Honors
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-6 text-[#243027]/65 sm:text-right">
            Recognitions from competitions and learning experiences along
            my journey.
          </p>
        </div>

        {/* Awards List */}
        <div className="reveal border-t border-[#243027]/15">
          {awards.map((award) => (
            <article
              key={award.number}
              className="group grid gap-3 border-b border-[#243027]/15 py-5 transition-all duration-300 hover:bg-[#EDF1E7]/60 sm:grid-cols-[55px_1fr_auto] sm:items-center sm:gap-6 sm:px-4"
            >
              {/* Number */}
              <span className="font-display text-xs font-semibold tracking-widest text-[#6F856B]">
                / {award.number}
              </span>

              {/* Main Content */}
              <div className="flex items-start gap-3">
                <img
                  src={award.decoration}
                  alt=""
                  aria-hidden="true"
                  className="mt-1 w-6 shrink-0 opacity-80 transition-transform duration-300 group-hover:rotate-45"
                />

                <div>
                  <span className="mb-1 inline-block text-[9px] font-bold uppercase tracking-[0.2em] text-[#6F856B]">
                    {award.category}
                  </span>

                  <h3 className="font-display text-lg font-bold leading-snug text-[#243027] transition-colors duration-300 group-hover:text-[#4F6B52] sm:text-xl">
                    {award.title}
                  </h3>

                  <p className="mt-1 max-w-xl text-xs leading-relaxed text-[#243027]/65 sm:text-sm">
                    {award.event}
                  </p>

                  {/* Certificate Link */}
                  <a
                    href={award.certificate}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#4F6B52] transition-all duration-300 hover:gap-2.5 hover:text-[#243027]"
                  >
                    View Certificate
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7" />
                      <path d="M7 7h10v10" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Achievement Type */}
              <div className="pl-9 sm:pl-0 sm:text-right">
                <span className="inline-flex rounded-full border border-[#4F6B52]/25 px-3 py-1.5 text-[10px] font-medium text-[#4F6B52]">
                  {award.type}
                </span>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Awards;
