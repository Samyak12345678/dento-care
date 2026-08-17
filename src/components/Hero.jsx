export default function Hero() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-cyan-700 flex items-center pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-cyan-300 rounded-full animate-pulse"></span>
              Accepting New Patients
            </div>
            <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Your Perfect{' '}
              <span className="text-cyan-300">Smile</span>{' '}
              Starts Here
            </h1>
            <p className="text-blue-100 text-lg leading-relaxed mb-8 max-w-lg">
              Experience world-class dental care with our team of expert dentists. From routine checkups to
              cosmetic transformations, we deliver gentle, effective treatment in a warm and welcoming environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                Book Now
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-200"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Content - Stats Card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-white/15 backdrop-blur-md border border-white/30 rounded-3xl p-8 w-80 shadow-2xl">
                <div className="text-center mb-6">
                  <div className="text-7xl mb-3">🦷</div>
                  <h3 className="text-white font-bold text-xl">Dento Care Clinic</h3>
                  <p className="text-blue-200 text-sm mt-1">Trusted by thousands</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-extrabold text-white">15+</div>
                    <div className="text-blue-200 text-xs mt-1">Years of Care</div>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-extrabold text-white">5K+</div>
                    <div className="text-blue-200 text-xs mt-1">Happy Patients</div>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-extrabold text-white">4.9★</div>
                    <div className="text-blue-200 text-xs mt-1">Avg Rating</div>
                  </div>
                  <div className="bg-white/20 rounded-2xl p-4 text-center">
                    <div className="text-3xl font-extrabold text-white">3</div>
                    <div className="text-blue-200 text-xs mt-1">Expert Doctors</div>
                  </div>
                </div>
                <div className="mt-6 bg-cyan-400/30 rounded-2xl p-4 flex items-center gap-3">
                  <div className="w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center text-white font-bold shrink-0">✓</div>
                  <div>
                    <div className="text-white font-semibold text-sm">Same-Day Appointments</div>
                    <div className="text-blue-200 text-xs">Available for emergencies</div>
                  </div>
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 font-bold text-sm px-4 py-2 rounded-full shadow-lg">
                ⭐ Top Rated
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
