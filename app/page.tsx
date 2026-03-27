import Image from "next/image";
import Link from "next/link";
import { productTiers } from "@/lib/products";

export default function Home() {
  return (
    <div className="relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <div className="absolute left-0 top-24 h-80 w-80 rounded-full bg-sky-400/20 blur-3xl" />
        <div className="absolute right-0 top-64 h-96 w-96 rounded-full bg-cyan-300/10 blur-3xl" />
      </div>

      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-12 md:px-10 md:py-16">
        <section className="glass-card fade-up relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(56,189,248,0.16)_0%,rgba(56,189,248,0.02)_35%,transparent_60%)]" />
          <div className="relative grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-sky-300/40 bg-sky-300/10 px-3 py-1 text-xs tracking-[0.2em] text-sky-200 uppercase">
                DataDraft Solutions
              </p>
              <h1 className="font-heading max-w-3xl text-3xl leading-tight font-semibold text-white md:text-5xl">
                Unlocking Business Potential with Precision Data Intelligence.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                Access expert-grade financial models, strategic templates, and
                operational frameworks to drive scalable growth.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="#tiers"
                  className="inline-flex rounded-lg border border-sky-300/45 bg-sky-300/15 px-5 py-2.5 text-sm font-medium text-sky-100 transition hover:scale-[1.03] hover:border-sky-300/80 hover:bg-sky-300/25"
                >
                  Explore tiers
                </Link>
                <Link
                  href="#results"
                  className="inline-flex rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-300/40 hover:text-sky-100"
                >
                  See business outcomes
                </Link>
              </div>
            </div>
            <div className="relative mx-auto h-64 w-full max-w-sm">
              <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-300 shadow-[0_0_20px_6px_rgba(56,189,248,0.4)]" />
              <div className="absolute left-[18%] top-[30%] h-2 w-2 rounded-full bg-cyan-200" />
              <div className="absolute left-[72%] top-[18%] h-2 w-2 rounded-full bg-cyan-200" />
              <div className="absolute left-[82%] top-[52%] h-2 w-2 rounded-full bg-cyan-200" />
              <div className="absolute left-[28%] top-[74%] h-2 w-2 rounded-full bg-cyan-200" />
              <div className="absolute left-[60%] top-[82%] h-2 w-2 rounded-full bg-cyan-200" />
              <svg
                viewBox="0 0 320 260"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M40 70 L160 130 L232 46 L272 136 L90 192 L196 218"
                  fill="none"
                  stroke="rgba(56,189,248,0.65)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeDasharray="3 6"
                />
                <path
                  d="M40 70 C105 20, 214 18, 272 136"
                  fill="none"
                  stroke="rgba(125,211,252,0.35)"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
          </div>
        </section>

        <section id="tiers" className="fade-up fade-up-delay-1">
          <h2 className="font-heading mb-6 text-2xl font-semibold text-white md:text-3xl">
            The Data Intelligence Tiers
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {productTiers.map((tier) => (
              <article
                key={tier.name}
                className="glass-card group rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-sky-300/60 hover:shadow-[0_10px_32px_-14px_rgba(56,189,248,0.55)]"
              >
                <p className="font-heading text-sm leading-snug text-slate-100">
                  Tier {tier.id}: {tier.name}
                </p>
                <p className="mt-4 text-2xl font-semibold text-sky-300">
                  {tier.price}
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Structured for immediate implementation and measurable outcomes.
                </p>
                <Link
                  href={`/products/${tier.slug}`}
                  className="mt-5 inline-flex rounded-lg border border-sky-300/45 bg-sky-300/15 px-4 py-2 text-sm font-medium text-sky-100 transition hover:scale-[1.03] hover:border-sky-300/80 hover:bg-sky-300/25"
                >
                  View product
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section id="integrity" className="fade-up fade-up-delay-2 glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-heading mb-6 text-2xl font-semibold text-white md:text-3xl">
            Data Integrity Standards
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-sky-300/25 text-sky-200">
                  <th className="px-4 py-3 font-medium">Standard</th>
                  <th className="px-4 py-3 font-medium">Specification</th>
                  <th className="px-4 py-3 font-medium">Business Impact</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-white/10">
                  <td className="px-4 py-3">Secure File Architecture</td>
                  <td className="px-4 py-3">
                    Macro-Free templates (.XLSX, .DOCX, .PPTX)
                  </td>
                  <td className="px-4 py-3">
                    Reduces execution risk and supports secure deployment.
                  </td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-4 py-3">Platform Optimization</td>
                  <td className="px-4 py-3">
                    Built for modern Excel and Google Sheets workflows
                  </td>
                  <td className="px-4 py-3">
                    Seamless collaboration across distributed teams.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Data Privacy by Design</td>
                  <td className="px-4 py-3">
                    Frameworks engineered with privacy-first handling principles
                  </td>
                  <td className="px-4 py-3">
                    Protects operational intelligence and supports compliance.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="results" className="fade-up glass-card rounded-2xl p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1.1fr_1fr] md:items-center">
            <div>
              <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
                Proof-Driven Business Outcomes
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Built for teams that need measurable gains, not generic templates.
                DataDraft frameworks prioritize faster decisions, cleaner planning,
                and stronger execution visibility.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <article className="rounded-xl border border-white/10 bg-slate-900/35 p-3">
                  <p className="font-heading text-2xl text-sky-300">3x</p>
                  <p className="mt-1 text-xs text-slate-300">Faster strategic planning cycles</p>
                </article>
                <article className="rounded-xl border border-white/10 bg-slate-900/35 p-3">
                  <p className="font-heading text-2xl text-sky-300">40%</p>
                  <p className="mt-1 text-xs text-slate-300">Reduction in manual reporting overhead</p>
                </article>
                <article className="rounded-xl border border-white/10 bg-slate-900/35 p-3">
                  <p className="font-heading text-2xl text-sky-300">92%</p>
                  <p className="mt-1 text-xs text-slate-300">Teams report stronger decision confidence</p>
                </article>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10">
              <Image
                src="/insight-visual-1.svg"
                alt="Data dashboard visualization representing business intelligence"
                width={1200}
                height={760}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </section>

        <section className="fade-up fade-up-delay-3 glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            About the Intelligence Lab
          </h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-slate-300">
            DataDraft Solutions transforms complex business data into clear,
            actionable frameworks. We empower SMEs and startups with the models
            and templates used by top-tier consultancies.
          </p>
        </section>

        <section className="fade-up glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            Why Teams Choose DataDraft
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <article className="rounded-xl border border-white/10 bg-slate-900/35 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Consultancy-Grade Structure
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Templates mirror real strategic and finance workflows used by
                top advisory teams.
              </p>
            </article>
            <article className="rounded-xl border border-white/10 bg-slate-900/35 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Built for Fast Adoption
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Clear documentation and pre-configured structures make execution
                immediate and practical.
              </p>
            </article>
            <article className="rounded-xl border border-white/10 bg-slate-900/35 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Security-First Design
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Macro-free architecture keeps deployments safer and easier to
                validate internally.
              </p>
            </article>
          </div>
        </section>

        <section className="fade-up glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            Implementation Journey
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {[
              "Select your tier based on growth stage",
              "Download and configure with your data",
              "Apply strategic and financial decision rules",
              "Track outcomes and iterate monthly",
            ].map((step, index) => (
              <article key={step} className="rounded-xl border border-sky-300/20 p-4">
                <p className="font-heading text-sm text-sky-300">Step {index + 1}</p>
                <p className="mt-2 text-sm text-slate-300">{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fade-up glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            Compare Your Options
          </h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/15 text-sky-200">
                  <th className="px-4 py-3">Feature</th>
                  <th className="px-4 py-3">DataDraft Solutions</th>
                  <th className="px-4 py-3">Generic Templates</th>
                </tr>
              </thead>
              <tbody className="text-slate-300">
                <tr className="border-b border-white/10">
                  <td className="px-4 py-3">Strategic depth</td>
                  <td className="px-4 py-3">Consultancy-grade frameworks</td>
                  <td className="px-4 py-3">Basic spreadsheet structures</td>
                </tr>
                <tr className="border-b border-white/10">
                  <td className="px-4 py-3">Execution readiness</td>
                  <td className="px-4 py-3">Immediate, guided implementation</td>
                  <td className="px-4 py-3">Manual setup and heavy customization</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Data integrity</td>
                  <td className="px-4 py-3">Macro-free and privacy-conscious</td>
                  <td className="px-4 py-3">Security standards often unclear</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="fade-up glass-card rounded-2xl p-6 md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_1.05fr] md:items-center">
            <div className="overflow-hidden rounded-xl border border-white/10">
              <Image
                src="/insight-visual-2.svg"
                alt="Operational planning and analytics scene"
                width={1200}
                height={760}
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
                Final Call to Scale with Confidence
              </h2>
              <p className="mt-4 leading-relaxed text-slate-300">
                Select the tier that matches your growth stage and get started
                with practical frameworks trusted by founders, finance teams, and
                operations leaders.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="#tiers"
                  className="inline-flex rounded-lg border border-sky-300/45 bg-sky-300/15 px-5 py-2.5 text-sm font-medium text-sky-100 transition hover:scale-[1.03] hover:border-sky-300/80 hover:bg-sky-300/25"
                >
                  Choose your tier
                </Link>
                <a
                  href="mailto:mohamedbakou309@gmail.com"
                  className="inline-flex rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-slate-100 transition hover:border-sky-300/40 hover:text-sky-100"
                >
                  Contact sales
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="faq" className="fade-up glass-card rounded-2xl p-6 md:p-8">
          <h2 className="font-heading text-2xl font-semibold text-white md:text-3xl">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-xl border border-white/10 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Are the templates beginner-friendly?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Yes. Each package is designed with practical structure so teams
                can execute without advanced modeling backgrounds.
              </p>
            </article>
            <article className="rounded-xl border border-white/10 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Which tools are supported?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Core files are optimized for Excel and Google Sheets, with clean
                formatting for modern collaboration workflows.
              </p>
            </article>
            <article className="rounded-xl border border-white/10 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Is this suitable for startups and SMEs?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                Absolutely. DataDraft Solutions is engineered specifically for
                agile businesses scaling operations and finance maturity.
              </p>
            </article>
            <article className="rounded-xl border border-white/10 p-4">
              <h3 className="font-heading text-base text-sky-200">
                Do I get future updates?
              </h3>
              <p className="mt-2 text-sm text-slate-300">
                The Intelligence Vault includes lifetime access and update-ready
                assets for long-term implementation value.
              </p>
            </article>
          </div>
        </section>
      </main>

      <footer className="border-t border-sky-300/20 bg-slate-950/50">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 py-8 text-sm text-slate-300 md:grid-cols-4 md:px-10">
          <div>
            <h3 className="font-heading text-base font-medium text-sky-200">
              Licensing
            </h3>
            <p className="mt-2">
              Professional Use License: Valid for single organizations.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-base font-medium text-sky-200">
              Refund Policy
            </h3>
            <p className="mt-2">
              Due to immediate access to proprietary digital models, all data
              product sales are final.
            </p>
          </div>
          <div>
            <h3 className="font-heading text-base font-medium text-sky-200">
              Support
            </h3>
            <p className="mt-2">mohamedbakou309@gmail.com</p>
          </div>
          <div>
            <h3 className="font-heading text-base font-medium text-sky-200">
              Legal
            </h3>
            <nav className="mt-2 flex flex-col gap-1">
              <Link href="/about-us" className="hover:text-sky-200">
                About Us
              </Link>
              <Link href="/terms-of-service" className="hover:text-sky-200">
                Terms of Service
              </Link>
              <Link href="/privacy-policy" className="hover:text-sky-200">
                Privacy Policy
              </Link>
              <Link href="/refund-policy" className="hover:text-sky-200">
                Refund Policy
              </Link>
              <Link href="/dmca-ownership" className="hover:text-sky-200">
                DMCA / Ownership
              </Link>
            </nav>
          </div>
        </div>
      </footer>
    </div>
  );
}
