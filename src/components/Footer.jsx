const quickLinks = ['Home', 'Services', 'About', 'Testimonials', 'Contact']
const quickHrefs = ['#home', '#services', '#about', '#testimonials', '#contact']

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Clinic Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🦷</span>
              <span className="text-xl font-bold text-white">Dento Care</span>
              <span className="text-xl font-bold text-blue-400">Dental</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Dedicated to providing exceptional dental care with a gentle touch. Your smile is our passion,
              and your comfort is our priority.
            </p>
            <div className="flex items-center gap-2 bg-blue-600/20 border border-blue-600/30 rounded-xl px-4 py-3">
              <span className="text-green-400 text-lg">●</span>
              <div>
                <div className="text-white text-sm font-semibold">Open Today</div>
                <div className="text-gray-400 text-xs">Mon-Fri: 8am – 7pm</div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, i) => (
                <li key={link}>
                  <a
                    href={quickHrefs[i]}
                    className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center gap-2 text-sm"
                  >
                    <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 8 8">
                      <path d="M1.5 0L8 4 1.5 8V0z" />
                    </svg>
                    {link}
                  </a>
                </li>
              ))}
              <li>
                <a href="#appointment" className="text-gray-400 hover:text-blue-400 transition-colors duration-200 flex items-center gap-2 text-sm">
                  <svg className="w-3 h-3 text-blue-500" fill="currentColor" viewBox="0 0 8 8">
                    <path d="M1.5 0L8 4 1.5 8V0z" />
                  </svg>
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-0.5">📍</span>
                <div className="text-gray-400 text-sm">
                  Bhumikalosa, Sector 19<br />
                  Airoli, Navi Mumbai
                </div>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-400">📞</span>
                <a href="tel:+15551234567" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-blue-400">✉️</span>
                <a href="mailto:info@dentocare.com" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  info@dentocare.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-400 mt-0.5">🕒</span>
                <div className="text-gray-400 text-sm">
                  Mon–Fri: 8am – 7pm<br />
                  Sat: 9am – 5pm<br />
                  Sun: Emergency only
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Social */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5">Follow Us</h4>
            <p className="text-gray-400 text-sm mb-5">
              Stay connected for tips, before &amp; after transformations, and special offers.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { name: 'Facebook', icon: '📘', color: 'hover:text-blue-500' },
                { name: 'Instagram', icon: '📸', color: 'hover:text-pink-400' },
                { name: 'Twitter / X', icon: '🐦', color: 'hover:text-sky-400' },
                { name: 'YouTube', icon: '▶️', color: 'hover:text-red-400' },
              ].map(social => (
                <a
                  key={social.name}
                  href="#"
                  className={`flex items-center gap-3 text-gray-400 ${social.color} transition-colors duration-200 text-sm`}
                >
                  <span>{social.icon}</span>
                  {social.name}
                </a>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <div className="text-white text-sm font-semibold mb-2">Newsletter</div>
              <div className="flex">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-gray-800 border border-gray-700 text-white text-sm px-3 py-2 rounded-l-lg focus:outline-none focus:border-blue-500"
                />
                <button className="bg-blue-600 text-white px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors text-sm font-semibold">
                  Join
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {year} Dento Care. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-gray-300 transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
