const services = [
  {
    icon: '🦷',
    title: 'General Dentistry',
    description: 'Comprehensive checkups, cleanings, fillings, and preventive care to keep your teeth healthy and strong for life.',
    color: 'blue',
  },
  {
    icon: '✨',
    title: 'Cosmetic Dentistry',
    description: 'Veneers, bonding, and smile makeovers to give you the confident, beautiful smile you have always dreamed of.',
    color: 'purple',
  },
  {
    icon: '😁',
    title: 'Orthodontics',
    description: 'Traditional braces and clear aligner therapy to straighten teeth and correct bite issues at any age.',
    color: 'cyan',
  },
  {
    icon: '⚡',
    title: 'Teeth Whitening',
    description: 'Professional in-office and take-home whitening treatments that deliver dramatically brighter results.',
    color: 'yellow',
  },
  {
    icon: '🔬',
    title: 'Dental Implants',
    description: 'State-of-the-art permanent tooth replacement solutions that look, feel, and function like your natural teeth.',
    color: 'green',
  },
  {
    icon: '🚨',
    title: 'Emergency Care',
    description: 'Same-day emergency appointments for toothaches, broken teeth, lost fillings, and other urgent dental needs.',
    color: 'red',
  },
]

const colorMap = {
  blue: { bg: 'bg-blue-50', border: 'hover:border-blue-300', icon: 'bg-blue-100', accent: 'text-blue-600' },
  purple: { bg: 'bg-purple-50', border: 'hover:border-purple-300', icon: 'bg-purple-100', accent: 'text-purple-600' },
  cyan: { bg: 'bg-cyan-50', border: 'hover:border-cyan-300', icon: 'bg-cyan-100', accent: 'text-cyan-600' },
  yellow: { bg: 'bg-yellow-50', border: 'hover:border-yellow-300', icon: 'bg-yellow-100', accent: 'text-yellow-600' },
  green: { bg: 'bg-green-50', border: 'hover:border-green-300', icon: 'bg-green-100', accent: 'text-green-600' },
  red: { bg: 'bg-red-50', border: 'hover:border-red-300', icon: 'bg-red-100', accent: 'text-red-600' },
}

export default function Services() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Our Dental Services
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From preventive care to complex restorations, our experienced team provides a full spectrum of
            dental services using the latest technology.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const colors = colorMap[service.color]
            return (
              <div
                key={service.title}
                className={`group bg-white border-2 border-transparent ${colors.border} rounded-2xl p-8 cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
              >
                <div className={`w-16 h-16 ${colors.icon} rounded-2xl flex items-center justify-center text-3xl mb-5 transition-transform duration-300 group-hover:scale-110`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed">{service.description}</p>
                <div className={`mt-5 flex items-center gap-1 ${colors.accent} font-semibold text-sm`}>
                  Learn more
                  <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
