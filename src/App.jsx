function App() {
  const highlights = [
    'React + Vite for a fast editing loop',
    'Tailwind CSS utilities ready to use',
    'Responsive sections for intro, work, and contact',
  ]

  const projects = [
    {
      name: 'Portfolio Case Study',
      description:
        'A featured project area for showing the problem, your process, and measurable outcomes.',
    },
    {
      name: 'Writing and Notes',
      description:
        'A flexible section for essays, changelogs, or short posts that reflect how you think.',
    },
    {
      name: 'Now Page',
      description:
        'A quick snapshot of what you are building, learning, and exploring right now.',
    },
  ]

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-6 text-slate-100 sm:px-8 lg:px-10">
      <section className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/6 shadow-2xl shadow-black/20 backdrop-blur">
        <div className="border-b border-white/10 px-6 py-4 text-sm text-slate-300 sm:px-8">
          Personal website starter
        </div>

        <div className="grid gap-12 px-6 py-10 sm:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:px-10 lg:py-14">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-100">
              Vite + React + Tailwind is configured
            </div>

            <div className="space-y-5">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                Your name here
              </p>
              <h1 className="max-w-3xl text-5xl leading-none font-semibold tracking-tight text-white sm:text-6xl">
                Build a personal website that feels clear, modern, and truly yours.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                This starter gives you a polished foundation for an introduction,
                project highlights, and contact links. Replace the copy in
                <code className="mx-1 rounded bg-white/10 px-2 py-1 text-sm text-cyan-100">
                  src/App.jsx
                </code>
                with your own story and work.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-300"
              >
                View sections
              </a>
              <a
                href="#contact"
                className="rounded-full border border-white/15 px-5 py-3 font-medium text-white transition hover:border-cyan-300 hover:text-cyan-200"
              >
                Add your links
              </a>
            </div>
          </div>

          <aside className="rounded-[1.5rem] border border-white/10 bg-slate-950/40 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
              Ready now
            </p>
            <ul className="mt-5 space-y-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-sm leading-6 text-slate-200"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section
        id="projects"
        className="grid gap-6 px-1 py-10 md:grid-cols-3 md:py-14"
      >
        {projects.map((project) => (
          <article
            key={project.name}
            className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur"
          >
            <p className="text-sm uppercase tracking-[0.25em] text-slate-400">
              Section
            </p>
            <h2 className="mt-4 text-2xl font-semibold text-white">
              {project.name}
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-300">
              {project.description}
            </p>
          </article>
        ))}
      </section>

      <section
        id="contact"
        className="mb-8 rounded-[2rem] border border-white/10 bg-gradient-to-r from-cyan-400/12 via-sky-400/10 to-transparent px-6 py-8 sm:px-8"
      >
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">
          Next steps
        </p>
        <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          Start customizing the content and make it unmistakably yours.
        </h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
          Add your real name, project details, resume link, and social profiles.
          You can also split this into reusable components once the content takes shape.
        </p>
      </section>
    </main>
  )
}

export default App
