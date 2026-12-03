
function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#243027] text-[#FAF8F3]">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="flex flex-col gap-5 border-t border-[#FAF8F3]/15 py-8 md:flex-row md:items-center md:justify-between">

          <div>
            <h3 className="text-lg font-semibold tracking-wide">
              Dwi Laras Setyadita<span className="text-[#C2AA71]">.</span>
            </h3>
            <p className="mt-1 text-xs text-[#FAF8F3]/50">
              Data Analyst · Technology Enthusiast
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-[#FAF8F3]/60">
            <a href="#home" className="transition hover:text-[#C2AA71]">
              Home
            </a>
            <a href="#about" className="transition hover:text-[#C2AA71]">
              About
            </a>
            <a href="#projects" className="transition hover:text-[#C2AA71]">
              Projects
            </a>
            <a href="#contact" className="transition hover:text-[#C2AA71]">
              Contact
            </a>
          </div>

          <p className="text-xs text-[#FAF8F3]/40">
            © {currentYear} Dwi Laras Setyadita. All rights reserved.
          </p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;
