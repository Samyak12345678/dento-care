const doctors = [
  {
    initials: 'NP',
    name: 'Dr. Nilesh Parekh',
    title: 'Lead Dentist & Founder',
    specialty: 'General & Restorative',
    bg: 'from-blue-500 to-blue-700',
    bio: 'Dr. Nilesh Parekh leads Dento Care with years of dedicated practice and a passion for preventive care and patient comfort.',
  },
  {
    initials: 'RP',
    name: 'Dr. Romi Parekh',
    title: 'Dental Specialist',
    specialty: 'Cosmetic & Smile Design',
    bg: 'from-purple-500 to-purple-700',
    bio: 'Dr. Romi Parekh brings expertise in cosmetic dentistry and smile design, helping patients achieve beautiful, confident smiles.',
  },
]

export default function About() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-blue-600 font-semibold text-sm uppercase tracking-widest">Our Story</span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mt-2 mb-4">
            About Dento Care
          </h2>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left: Story */}
          <div>
            <div className="relative">
              <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-blue-600 to-cyan-400 rounded-full"></div>
              <div className="pl-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">A Legacy of Healthy Smiles</h3>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Dento Care was founded by Dr. Nilesh Parekh and Dr. Romi Parekh with a simple but powerful vision:
                  to make exceptional dental care accessible, comfortable, and genuinely life-changing for every patient
                  who walks through our doors.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  Over the past 15 years, we have grown from a one-room practice into a full-service dental clinic
                  serving thousands of patients across the region. Throughout our growth, we have never wavered from
                  our founding commitment to personalized, compassionate care.
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  We invest in the latest dental technology — from digital X-rays to 3D smile simulations — so we can
                  deliver precise, efficient, and comfortable treatments. Our team participates in continuous education
                  to stay at the forefront of modern dentistry.
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    { label: 'State-of-the-Art Equipment', icon: '🔬' },
                    { label: 'Gentle & Caring Approach', icon: '💙' },
                    { label: 'Flexible Payment Plans', icon: '💳' },
                    { label: 'All Ages Welcome', icon: '👨‍👩‍👧‍👦' },
                  ].map(item => (
                    <div key={item.label} className="flex items-start gap-3">
                      <span className="text-2xl">{item.icon}</span>
                      <span className="text-gray-700 font-medium text-sm leading-snug">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Mission card */}
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 border border-blue-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h3>
            <blockquote className="text-blue-700 text-xl font-semibold italic leading-relaxed border-l-4 border-blue-400 pl-4 mb-8">
              &ldquo;To provide every patient with the highest standard of dental care in a warm, judgment-free
              environment — because a healthy smile is a foundation for a healthy life.&rdquo;
            </blockquote>
            <div className="space-y-4">
              {['Personalized treatment plans for every patient', 'No surprise fees — full transparency always', 'Anxiety-free environment with sedation options', 'Open evenings & weekends for your convenience'].map(item => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Doctors Section */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-10">Meet Our Expert Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doc) => (
              <div key={doc.name} className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center">
                <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${doc.bg} flex items-center justify-center text-white font-bold text-2xl mx-auto mb-5`}>
                  {doc.initials}
                </div>
                <h4 className="text-xl font-bold text-gray-900">{doc.name}</h4>
                <div className="text-blue-600 font-semibold text-sm mt-1">{doc.title}</div>
                <div className="inline-block bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full mt-2 mb-4">
                  {doc.specialty}
                </div>
                <p className="text-gray-500 text-sm leading-relaxed">{doc.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
