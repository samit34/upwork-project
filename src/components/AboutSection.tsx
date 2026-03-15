export default function AboutSection() {
  return (
    <section id="about" className="bg-slate-50 py-16 md:py-24">
      <div className="mx-auto max-w-4xl px-6">
        <h2 className="mb-6 text-center text-3xl font-bold text-slate-900 md:text-4xl">
          About Our Company
        </h2>
        <div className="space-y-4 text-slate-700">
          <p className="text-lg leading-relaxed">
            We are a trusted service provider based in <strong>Milan, Italy</strong>, offering
            professional healthcare and transportation services across Europe. Our company is
            government certified and committed to delivering reliable and affordable services.
          </p>
          <p className="text-lg leading-relaxed">
            With a team of over <strong>400 dedicated professionals</strong>, we focus on
            providing high-quality assistance while maintaining safety, trust, and efficiency.
            Our services operate <strong>24 hours a day, 7 days a week</strong>, ensuring that
            help is always available when needed.
          </p>
          <p className="text-lg leading-relaxed">
            We believe in building long-term relationships with our clients by offering
            dependable services at minimal and transparent charges.
          </p>
        </div>
      </div>
    </section>
  )
}
