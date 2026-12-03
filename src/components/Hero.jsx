
import { useEffect, useState } from "react";

function Hero() {
  const text = "Hi there, I'm Ras";

  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    // Typing
    if (!isDeleting && displayText.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayText(text.slice(0, displayText.length + 1));
      }, 100);
    }

    // Wait after typing
    else if (!isDeleting && displayText.length === text.length) {
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
    }

    // Deleting
    else if (isDeleting && displayText.length > 0) {
      timeout = setTimeout(() => {
        setDisplayText(text.slice(0, displayText.length - 1));
      }, 60);
    }

    // Restart typing
    else if (isDeleting && displayText.length === 0) {
      timeout = setTimeout(() => {
        setIsDeleting(false);
      }, 500);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#FAF8F3] px-5 pt-20 sm:px-8">

      {/* DECORATIVE CIRCLES */}
      <div className="pointer-events-none absolute -right-24 -top-20 h-80 w-80 rounded-full border border-[#6F856B]/15 sm:h-[420px] sm:w-[420px]" />
      <div className="pointer-events-none absolute -right-12 -top-8 h-64 w-64 rounded-full border border-[#B77E23]/15 sm:h-[320px] sm:w-[320px]" />
      <div className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-[#6F856B]/15 sm:h-[420px] sm:w-[420px]" />

      {/* CONTENT */}
      <div className="reveal relative z-10 mx-auto max-w-4xl text-center">

        {/* TOP LABEL */}
        <div className="mb-7 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#B77E23]" />

          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-[#4F6B52] sm:text-sm">
            Data Analyst · ML Engineer
          </p>

          <span className="h-px w-8 bg-[#B77E23]" />
        </div>

        {/* TYPEWRITER */}
        <h1 className="min-h-[1.3em] font-display text-4xl font-bold leading-tight tracking-tight text-[#243027] sm:text-6xl lg:text-7xl">
          {displayText}
          <span className="ml-1 animate-pulse text-[#6F856B]">
            |
          </span>
        </h1>

        {/* WELCOME TEXT */}
        <p className="mt-4 font-display text-2xl font-semibold leading-tight text-[#6F856B] sm:text-4xl lg:text-5xl">
          Welcome to my{" "}
          <span className="italic text-[#B77E23]">portfolio.</span>
        </p>

        {/* BUTTONS */}
        <div className="mx-auto mt-10 flex max-w-md flex-col justify-center gap-3 sm:flex-row">

          <a
            href="https://drive.google.com/file/d/1MKnpUujGklPymN6zKGxmpwRwX2ZlBszk/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#4F6B52] px-7 py-3.5 text-center text-sm font-semibold text-[#FAF8F3] shadow-[0_5px_15px_rgba(79,107,82,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#243027]"
          >
            Download My CV
          </a>

          <a
            href="#about"
            className="rounded-xl border border-[#243027]/10 bg-[#EDF1E7] px-7 py-3.5 text-center text-sm font-semibold text-[#243027] transition-all duration-300 hover:-translate-y-1 hover:border-[#4F6B52]/30 hover:bg-[#4F6B52] hover:text-[#FAF8F3]"
          >
            Know Me Better
          </a>

        </div>

        {/* SCROLL INDICATOR */}
        <div className="mt-16 flex flex-col items-center gap-3">
          <span className="h-9 w-px bg-gradient-to-b from-[#B77E23]/60 to-transparent" />

          <p className="text-[9px] font-medium uppercase tracking-[0.3em] text-[#243027]/40">
            Scroll to explore
          </p>
        </div>

      </div>
    </section>
  );
}

export default Hero;
