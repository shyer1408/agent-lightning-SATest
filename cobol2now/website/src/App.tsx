export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-slate-800">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight">
            COBOL<span className="text-blue-400">2</span>Now
          </span>
          <div className="flex gap-6 text-sm text-slate-300">
            <a href="#services" className="hover:text-white">
              Services
            </a>
            <a href="#process" className="hover:text-white">
              Process
            </a>
            <a href="#contact" className="hover:text-white">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h1 className="text-5xl font-bold tracking-tight">
            Modernize Your COBOL Systems
            <br />
            <span className="text-blue-400">In Weeks, Not Years</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            AI-powered migration that preserves 100% of your business logic. Delivered at a fraction
            of the cost of traditional consulting firms.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white hover:bg-blue-400"
            >
              Get a Free Health Check
            </a>
            <a
              href="#process"
              className="rounded-lg border border-slate-700 px-6 py-3 font-semibold text-slate-300 hover:border-slate-500"
            >
              Learn More
            </a>
          </div>
        </section>

        <section id="services" className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold">Our Services</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            <div className="rounded-xl border border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-blue-400">Free Health Check</h3>
              <p className="mt-2 text-slate-400">
                AI-powered analysis of your COBOL codebase. Get a dependency map, risk assessment,
                and migration roadmap — no strings attached.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-blue-400">Pilot Migration</h3>
              <p className="mt-2 text-slate-400">
                Select a single module. We translate, test, and validate it in parallel with your
                legacy system. Prove the approach before scaling.
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 p-6">
              <h3 className="text-lg font-semibold text-blue-400">Full Migration</h3>
              <p className="mt-2 text-slate-400">
                System-by-system modernization with CI/CD integration, API wrappers, cloud
                deployment, and knowledge transfer.
              </p>
            </div>
          </div>
        </section>

        <section id="process" className="mx-auto max-w-7xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold">How It Works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {['Analyze', 'Translate', 'Validate', 'Deploy'].map((step, i) => (
              <div key={step} className="text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-500/10 text-blue-400 text-lg font-bold">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-16 text-center">
          <h2 className="text-3xl font-bold">Ready to Modernize?</h2>
          <p className="mt-4 text-slate-400">
            Get your free COBOL Health Check and see what modernization looks like for your systems.
          </p>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
        &copy; {new Date().getFullYear()} COBOL2Now. All rights reserved.
      </footer>
    </div>
  );
}
