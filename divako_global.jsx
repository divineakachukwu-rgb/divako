export default function DivakoGlobalWebsite() {
  const logoSrc = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAwEAAAQACAYAAAC55FU+AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAADJYSURBVHhe7d1rqF3lncfx70xMiUi1RoM1tFiD1PgRkWQhQszEWEjQ7B9iIUQHsdD4ISY0Jsn4wxJDISL+wGjAiJgsCiY2LN8KoV3Q0EhQbKnVtJqgpY4kiY3tJ9s5c54zZnK+45zznDnnnL2e85zP7wPfmfO+M+cc59prr6xt27ZNAQAAAAAA4Aq9h7sAAAAAAAB4CwEFAAAAAABsQwABAAAAAACbEEAAAAAAAABbEEAAAAAAAABbEEAAAAAAAABb+QfSeBX4b0jgoQAAAABJRU5ErkJggg==";

  const divisions = [
    {
      title: "Divako Health",
      text: "Health awareness education, natural living guidance, wellness support, and practical preventive-health teaching for individuals and families.",
    },
    {
      title: "Divako Books",
      text: "Books, guides, digital resources, and educational publications focused on health awareness, natural living, and personal development.",
    },
    {
      title: "Divako Academy",
      text: "Masterclasses, consultations, webinars, and structured training programs for couples, families, groups, and communities.",
    },
    {
      title: "Divako Leadership",
      text: "Leadership education, speaking engagements, mentoring, and values-based empowerment for audiences seeking purposeful growth.",
    },
  ];

  const services = [
    "Health Awareness Training",
    "Natural Living Masterclasses",
    "Book Publishing & Educational Resources",
    "Couples Fertility Awareness Guidance",
    "Consultation & Speaking Engagements",
    "Leadership and Personal Development Sessions",
  ];

  const stats = [
    { value: "4", label: "Core Divisions" },
    { value: "Global", label: "Audience Vision" },
    { value: "1", label: "Founder-Led Brand" },
  ];

  return (
    <div className="min-h-screen bg-blue-50 text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <div className="flex items-center">
            <div>
              <div className="font-bold tracking-wide text-slate-900">DIVAKO GLOBAL</div>
              <div className="text-xs text-slate-500">Empowering Health. Transforming Lives.</div>
            </div>
          </div>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#about" className="hover:text-emerald-600">About</a>
            <a href="#divisions" className="hover:text-emerald-600">Divisions</a>
            <a href="#services" className="hover:text-emerald-600">Services</a>
            <a href="#contact" className="hover:text-emerald-600">Contact</a>
          </nav>

          <a
            href="mailto:info@divineakachukwu.com?subject=Consultation%20Request"
            className="hidden rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 md:inline-flex"
          >
            Book Consultation
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden bg-blue-50">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.10),transparent_35%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <div className="mb-6 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
                Founded by Akachukwu Divine
              </div>
              <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
                A global platform for health, learning, and leadership.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                DIVAKO GLOBAL is a global education and wellness brand committed to health awareness, natural living, leadership development, and practical knowledge that helps people live better.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="mailto:info@divineakachukwu.com?subject=Consultation%20Request"
                  className="rounded-2xl bg-emerald-500 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-200 transition hover:scale-[1.02] hover:bg-emerald-600"
                >
                  Book Consultation
                </a>
                <a
                  href="#divisions"
                  className="rounded-2xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-emerald-500 hover:text-emerald-600"
                >
                  Explore Divisions
                </a>
              </div>

              <div className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-2">
                {[
                  "info@divineakachukwu.com",
                  "book@divineakachukwu.com",
                  "herbal@divineakachukwu.com",
                  "leadership@divineakachukwu.com",
                ].map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm transition hover:border-emerald-400 hover:text-emerald-700"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-2xl shadow-slate-200/70">
                <div className="flex justify-center">
                  <img src={logoSrc} alt="DIVAKO GLOBAL logo" className="h-40 w-40 object-contain" />
                </div>
                <div className="mt-6 text-center">
                  <p className="text-sm uppercase tracking-[0.25em] text-emerald-600">Brand Vision</p>
                  <h2 className="mt-3 text-2xl font-bold text-slate-900">Empowering Health. Transforming Lives.</h2>
                  <p className="mt-4 leading-7 text-slate-600">
                    From health awareness resources to books, consultations, training, and leadership education, DIVAKO GLOBAL is built to serve local and international audiences with practical, accessible knowledge.
                  </p>
                </div>
                <div className="mt-6 grid gap-3">
                  <div className="rounded-2xl bg-blue-100 p-4 text-sm text-slate-700">Global health awareness and natural living education</div>
                  <div className="rounded-2xl bg-blue-100 p-4 text-sm text-slate-700">Books, courses, and digital learning resources</div>
                  <div className="rounded-2xl bg-blue-100 p-4 text-sm text-slate-700">Leadership, speaking, and transformation programs</div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="mt-2 text-sm text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 bg-blue-50" id="about">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">About the Brand</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">Built for global relevance, rooted in purpose.</h2>
            <p className="mt-6 max-w-3xl leading-8 text-slate-600">
              DIVAKO GLOBAL is the business brand created from the vision of Akachukwu Divine to provide practical education that crosses borders. The company brings together health awareness, natural living, books, training, and leadership into one globally scalable platform that can speak to audiences in Africa, Asia, Europe, North America, and beyond.
            </p>
          </div>

          <div className="grid gap-4">
            <div className="rounded-3xl border border-slate-200 bg-blue-100 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-600">Founder</p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                Akachukwu Divine is the founder of DIVAKO GLOBAL and serves as the public-facing voice behind its educational, wellness, and leadership mission.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-blue-100 p-6">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-600">Mission</p>
              <p className="mt-4 text-lg leading-8 text-slate-700">
                To empower individuals, families, and communities through knowledge that improves health, strengthens character, and transforms lives.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-blue-100" id="divisions">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Divisions</p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">The business structure of DIVAKO GLOBAL.</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {divisions.map((division) => (
              <div key={division.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <h3 className="text-xl font-semibold text-slate-900">{division.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{division.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 bg-blue-50" id="services">
        <div className="grid gap-10 md:grid-cols-[1fr_1fr] md:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Services</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">What DIVAKO GLOBAL offers.</h2>
            <p className="mt-4 max-w-2xl leading-8 text-slate-600">
              Our services are designed to be practical, teachable, and adaptable for local and international audiences seeking health education, personal development, and transformational learning.
            </p>
          </div>
          <div className="grid gap-4">
            {services.map((service) => (
              <div key={service} className="rounded-2xl border border-slate-200 bg-white p-5 text-slate-700 shadow-sm transition hover:border-emerald-300">
                {service}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,rgba(34,197,94,0.08),rgba(59,130,246,0.06))]" id="founder">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Founder Profile</p>
              <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">Akachukwu Divine</h2>
              <p className="mt-4 leading-8 text-slate-600">
                As founder of DIVAKO GLOBAL, Akachukwu Divine combines personal brand credibility with a global company structure. This allows the mission, message, and business to grow beyond a single product into a long-term legacy platform.
              </p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
              <p className="text-sm uppercase tracking-[0.25em] text-emerald-600">Primary Website</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">www.divineakachukwu.com</p>
              <p className="mt-6 text-sm uppercase tracking-[0.25em] text-emerald-600">Future Company Domain</p>
              <p className="mt-3 text-xl font-semibold text-slate-900">www.divakoglobal.com</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 bg-blue-50" id="contact">
        <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-600">Contact</p>
            <h2 className="mt-4 text-3xl font-bold text-slate-900 md:text-4xl">Connect with DIVAKO GLOBAL.</h2>
            <p className="mt-4 max-w-2xl leading-8 text-slate-600">
              For speaking invitations, consultations, book inquiries, herbal inquiries, leadership programs, partnerships, and educational collaboration, reach out through the appropriate contact channel.
            </p>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg">
            <div className="space-y-4 text-slate-700">
              {[
                "info@divineakachukwu.com",
                "book@divineakachukwu.com",
                "herbal@divineakachukwu.com",
                "leadership@divineakachukwu.com",
              ].map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="block rounded-2xl border border-slate-200 bg-blue-100 p-4 transition hover:border-emerald-400 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  {email}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
