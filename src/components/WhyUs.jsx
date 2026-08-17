const stats = [
  {
    number: '15+',
    label: 'Years Experience',
    description: 'Serving the community with trusted dental care since 2009.',
    icon: '🏆',
  },
  {
    number: '5,000+',
    label: 'Happy Patients',
    description: 'Thousands of smiles transformed by our dedicated team.',
    icon: '😊',
  },
  {
    number: '4.9★',
    label: 'Average Rating',
    description: 'Consistently top-rated on Google, Yelp, and Healthgrades.',
    icon: '⭐',
  },
  {
    number: 'Same-Day',
    label: 'Appointments',
    description: 'Emergency and last-minute slots always available for you.',
    icon: '📅',
  },
]

export default function WhyUs() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 to-blue-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-cyan-300 font-semibold text-sm uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-white mt-2 mb-4">
            Excellence in Every Smile
          </h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Our numbers speak for themselves. We are committed to delivering outstanding results
            and an exceptional patient experience every single visit.
          </p>
        </div>

        {/* Stat Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8 text-center hover:bg-white/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <div className="text-4xl lg:text-5xl font-extrabold text-white mb-2 leading-none">
                {stat.number}
              </div>
              <div className="text-cyan-300 font-bold text-lg mb-3">{stat.label}</div>
              <p className="text-blue-200 text-sm leading-relaxed">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="mt-16 bg-white/10 border border-white/20 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">Ready to Transform Your Smile?</h3>
            <p className="text-blue-200">Schedule your consultation today — it only takes 2 minutes.</p>
          </div>
          <a
            href="#appointment"
            className="shrink-0 bg-white text-blue-700 font-bold px-8 py-4 rounded-full hover:bg-blue-50 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Get Started Today
          </a>
        </div>
      </div>
    </section>
  )
}
