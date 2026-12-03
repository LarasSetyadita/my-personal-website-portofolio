
function Contact() {
  const socialLinks = [
    {
      name: "GitHub",
      handle: "Explore my projects",
      icon: "/images/github.png",
      url: "https://github.com/LarasSetyadita",
    },
    {
      name: "Instagram",
      handle: "A little glimpse of my life",
      icon: "/images/instagram.png",
      url: "https://www.instagram.com/rastyaditaa/",
    },
    {
      name: "LinkedIn",
      handle: "Let's connect professionally",
      icon: "/images/linkedin.png",
      url: "https://www.linkedin.com/in/dwi-laras-setyadita/",
    },
    {
      name: "Email",
      handle: "Send me an email",
      icon: "/images/email.png",
      url: "mailto:dwilarassetyadita@gmail.com",
    },
  ];

  return (
    <section id="contact" className="px-5 pb-24 sm:px-8 lg:px-12">
      <div className="reveal relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#EDF1E7] px-7 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">

        {/* Decorative elements */}
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-[#4F6B52]/10" />
        <div className="pointer-events-none absolute -right-10 -top-14 h-52 w-52 rounded-full border border-[#4F6B52]/10" />

        <div className="relative z-10 grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">

          {/* Left Content */}
          <div>
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-10 bg-[#4F6B52]" />
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#4F6B52]">
                Get in touch
              </span>
            </div>

            <h2 className="max-w-xl font-display text-5xl font-extrabold leading-[1.08] tracking-tight text-[#243027] sm:text-6xl lg:text-7xl">
              Have an idea?
              <br />
              <span className="font-medium italic text-[#6F856B]">
                Let's talk.
              </span>
            </h2>

            <p className="mt-8 max-w-md text-base leading-8 text-[#243027]/75 sm:text-lg">
              I'm always open to interesting conversations, new perspectives,
              and opportunities to create something meaningful together.
            </p>

            <div className="mt-10 flex items-center gap-3 text-sm font-medium text-[#4F6B52]">
              <span className="h-2 w-2 rounded-full bg-[#6F856B]" />
              Open to new opportunities
            </div>
          </div>

          {/* Right Social Links */}
          <div className="lg:pl-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#243027]/50">
              Find me around the web
            </p>

            <div className="border-t border-[#243027]/15">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={social.name === "Email" ? undefined : "noopener noreferrer"}
                  className="group flex items-center gap-4 border-b border-[#243027]/15 py-5 transition-all duration-300 hover:px-3"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F3] transition-colors duration-300 group-hover:bg-[#4F6B52]">
                    <img
                      src={social.icon}
                      alt=""
                      className="w-6 transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-lg font-bold text-[#243027]">
                      {social.name}
                    </h3>
                    <p className="text-sm text-[#243027]/55">
                      {social.handle}
                    </p>
                  </div>

                  <span className="text-xl text-[#4F6B52] transition-transform duration-300 group-hover:translate-x-1">
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>


      </div>
    </section>
  );
}

export default Contact;
