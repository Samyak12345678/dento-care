const testimonials = [
  {
    initials: 'JM',
    name: 'Jessica Martinez',
    role: 'Patient since 2020',
    quote:
      'Dento Care completely transformed my smile! The team was incredibly gentle and professional throughout my entire treatment. I now smile with full confidence for the first time in years. Truly life-changing!',
    stars: 5,
    bg: 'from-blue-500 to-blue-700',
  },
  {
    initials: 'RT',
    name: 'Robert Thompson',
    role: 'Patient since 2018',
    quote:
      'I had severe dental anxiety before coming here. Dr. Nilesh and the team made me feel completely at ease. Their patience and expertise are unmatched. I actually look forward to my appointments now!',
    stars: 5,
    bg: 'from-purple-500 to-purple-700',
  },
  {
    initials: 'AK',
    name: 'Amanda Kim',
    role: 'Patient since 2022',
    quote:
      'Got dental implants here after years of insecurity. The results are absolutely stunning — they look and feel completely natural. The whole process was smooth, and the staff kept me informed every step of the way.',
    stars: 5,
    bg: 'from-cyan-500 to-cyan-700',
  },
]

function Stars({ count }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">What Patients Say</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            Real Smiles, Real Stories
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Do not just take our word for it. Hear from the patients whose lives and smiles we have
            had the privilege of transforming.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 flex flex-col"
            >
              {/* Quote mark */}
              <div className="text-blue-100 text-7xl font-serif leading-none mb-4 select-none">&ldquo;</div>

              <p className="text-gray-600 leading-relaxed flex-1 -mt-6">{t.quote}</p>

              <div className="mt-6 pt-6 border-t border-gray-100 flex items-center gap-4">
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.bg} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-gray-900">{t.name}</div>
                  <div className="text-gray-400 text-sm">{t.role}</div>
                  <div className="mt-1">
                    <Stars count={t.stars} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating bar */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-center gap-8">
          <div className="text-center">
            <div className="text-6xl font-extrabold text-gray-900">4.9</div>
            <Stars count={5} />
            <div className="text-gray-500 text-sm mt-2">Overall Rating</div>
          </div>
          <div className="hidden md:block w-px h-20 bg-gray-200"></div>
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-gray-900">500+</div>
              <div className="text-gray-500 text-sm">Google Reviews</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">300+</div>
              <div className="text-gray-500 text-sm">Yelp Reviews</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">98%</div>
              <div className="text-gray-500 text-sm">Recommend Us</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
