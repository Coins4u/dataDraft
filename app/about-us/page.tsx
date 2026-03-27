export default function AboutUsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 md:px-10 md:py-16">
      <article className="glass-card rounded-3xl p-8 md:p-10">
        <h1 className="font-heading text-3xl font-semibold text-white md:text-4xl">
          About Us
        </h1>
        <p className="mt-5 leading-relaxed text-slate-300">
          DataDraft Solutions is a digital intelligence studio focused on helping
          SMEs, startups, and independent professionals make sharper strategic
          decisions through better data structure.
        </p>
        <p className="mt-4 leading-relaxed text-slate-300">
          Our product line includes financial modeling frameworks, operational
          planning dashboards, strategic business templates, and implementation
          guides designed for immediate adoption.
        </p>
        <p className="mt-4 leading-relaxed text-slate-300">
          Our mission is simple: convert complex business information into clear,
          actionable models that improve confidence, speed, and performance.
        </p>
      </article>
    </div>
  );
}
