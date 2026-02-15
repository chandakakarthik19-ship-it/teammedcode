import { Link } from 'react-router-dom'
import { useState } from 'react'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white bg-opacity-95 shadow-lg border-b border-gray-100">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 animate-slideRight hover:opacity-80 transition-opacity">
          <div className="text-3xl">🔥</div>
          <div className="flex flex-col gap-0">
            <span className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-navy to-coral">Team Med Codes</span>
            <span className="text-xs font-semibold text-coral">WE ARE - WE FOR</span>
          </div>
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-1">
          {[
            { to: '/', label: 'Home' },
            { to: '/?section=medical-courses', label: 'Medical Courses' },
            { to: '/alumni', label: 'Alumni' },
            { to: '/gallery', label: 'Gallery' },
            { to: '/contact', label: 'Contact' },
          ].map((item, idx) => (
            <Link
              key={idx}
              to={item.to}
              className="text-gray-700 hover:text-coral transition px-4 py-2 rounded-lg hover:bg-coral hover:bg-opacity-10 font-medium"
              style={{ animation: `slideUp 0.6s ease-out ${idx * 0.1}s both` }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/admin/login"
            className="text-gray-400 hover:text-gray-600 transition px-3 py-2 rounded-lg text-sm"
            title="Admin Access"
          >
            🔐
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700 hover:text-coral transition transform hover:scale-110"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="text-2xl">☰</span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-gradient-to-b from-white to-gray-50 border-t border-gray-200 animate-slideDown">
          <div className="container mx-auto px-4 py-6 space-y-3">
            {[
              { to: '/', label: 'Home' },
              { to: '/?section=medical-courses', label: 'Medical Courses' },
              { to: '/alumni', label: 'Alumni' },
              { to: '/gallery', label: 'Gallery' },
              { to: '/contact', label: 'Contact' },
            ].map((item, idx) => (
              <Link 
                key={idx}
                to={item.to} 
                className="block text-gray-700 hover:text-coral transition px-4 py-3 rounded-lg hover:bg-coral hover:bg-opacity-10 font-medium"
                style={{ animation: `slideUp 0.4s ease-out ${idx * 0.08}s both` }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
