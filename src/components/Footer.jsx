import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-navy-dark via-navy to-navy-dark text-white mt-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-coral rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-coral-light rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div className="animate-slideUp">
            <div className="flex items-center gap-2 mb-4">
              <div className="text-3xl">🔥</div>
              <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-coral to-coral-light">Team Med Codes</h3>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Transforming careers through industry-certified training in Medical Coding.
            </p>
            <p className="text-coral font-semibold text-sm mt-2">WE ARE - WE FOR</p>
          </div>

          {/* Medical Courses */}
          <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <h4 className="text-lg font-bold mb-4 text-white">Medical Courses</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              {['CPC (AAPC)', 'CCS (AHIMA)', 'SDS Surgery', 'Home Health', 'ED/EM Training', 'IPDRG Coding'].map((course, idx) => (
                <li key={idx} className="hover:text-coral transition">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-lg font-bold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-coral transition transform hover:translate-x-1 inline-block">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/alumni" className="hover:text-coral transition transform hover:translate-x-1 inline-block">
                  Alumni
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-coral transition transform hover:translate-x-1 inline-block">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-coral transition transform hover:translate-x-1 inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <h4 className="text-lg font-bold mb-4 text-white">Contact</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="hover:text-coral transition">📧 support@techforgeacademy.com</li>
              <li className="hover:text-coral transition">📱 +91 9492269498</li>
              <li className="hover:text-coral transition">📱 +91 7659030520</li>
              <li>
                <Link to="/contact" className="hover:text-coral transition">
                  Get in Touch →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm animate-fadeIn">
          <p>&copy; 2026 Team Med Codes. All rights reserved. | Transform Your Career with Excellence</p>
        </div>
      </div>
    </footer>
  )
}
