import { Link, useLocation } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Home() {
  const location = useLocation()
  const [hoveredCourse, setHoveredCourse] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [showEnrollForm, setShowEnrollForm] = useState(false)
  const [apiCourses, setApiCourses] = useState([])
  const [enrollFormData, setEnrollFormData] = useState({
    name: '',
    email: '',
    phone: '',
    education: '',
    message: ''
  })
  const [formSubmitting, setFormSubmitting] = useState(false)
  const [formSuccess, setFormSuccess] = useState(false)

  // Handle scroll to section when URL contains section query parameter
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const section = params.get('section')
    if (section) {
      setTimeout(() => {
        const element = document.getElementById(section)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      }, 100)
    }
  }, [location])

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await axios.get('/api/courses')
        if (Array.isArray(response.data)) {
          setApiCourses(response.data)
        } else {
          setApiCourses([])
        }
      } catch (error) {
        console.warn('Failed to load courses for home page:', error.message)
        setApiCourses([])
      }
    }

    fetchCourses()
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleEnrollFormChange = (e) => {
    setEnrollFormData({
      ...enrollFormData,
      [e.target.name]: e.target.value
    })
  }

  const handleEnrollSubmit = async (e) => {
    e.preventDefault()
    setFormSubmitting(true)
    
    try {
      await axios.post('/api/enrollments', {
        name: enrollFormData.name,
        email: enrollFormData.email,
        phone: enrollFormData.phone,
        courseInterest: selectedCourse?.name || 'Unknown Course',
        educationalQualification: enrollFormData.education,
        additionalInformation: enrollFormData.message,
        status: 'New'
      })
      
      setFormSuccess(true)
      setTimeout(() => {
        setShowEnrollForm(false)
        setFormSuccess(false)
        setEnrollFormData({
          name: '',
          email: '',
          phone: '',
          education: '',
          message: ''
        })
      }, 2000)
    } catch (error) {
      console.error('Enrollment error:', error)
      alert('Failed to submit enrollment. Please try again.')
    } finally {
      setFormSubmitting(false)
    }
  }

  const defaultLearnings = [
    'Industry-standard practices and methodologies',
    'Hands-on practical experience',
    'Real-world case studies and projects',
    'Certification preparation'
  ]

  const defaultFeatures = {
    quizzes: 'Evaluating understanding every weekend',
    assessment: 'Comprehensive quizzes (over 10) at the end of each course',
    support: 'WhatsApp Support & AI Assistance Available'
  }

  const mapApiCourse = (course, icon) => ({
    id: course._id,
    name: course.name,
    duration: course.duration,
    mode: course.mode,
    icon,
    type: course.category === 'IT' ? 'IT Course' : 'Medical Coding Course',
    overview: course.description || 'Course details will be shared during enrollment.',
    learnings: course.curriculum?.length ? course.curriculum : defaultLearnings,
    features: defaultFeatures,
    maxStudents: course.maxStudents,
    instructor: course.instructor
  })

  const apiMedicalCourses = apiCourses
    .filter(course => course.category === 'Medical')
    .map(course => mapApiCourse(course, '🏥'))

  const apiItCourses = apiCourses
    .filter(course => course.category === 'IT')
    .map(course => mapApiCourse(course, '💻'))

  const medicalCourses = apiMedicalCourses.length > 0 ? apiMedicalCourses : [
    { 
      id: 1, 
      name: 'CPC (AAPC)', 
      duration: '45 Days', 
      mode: 'Online/Offline', 
      icon: '📋',
      type: 'Medical Coding Course',
      overview: 'This comprehensive CPC (AAPC) course is designed to provide you with industry-relevant skills and certification in medical coding.',
      learnings: [
        'Industry-standard practices and methodologies',
        'Hands-on practical experience',
        'Real-world case studies and projects',
        'Certification preparation'
      ],
      features: {
        quizzes: 'Evaluating understanding every weekend',
        assessment: 'Comprehensive quizzes (over 10) at the end of each course',
        support: 'WhatsApp Support & AI Assistance Available'
      }
    },
    { 
      id: 2, 
      name: 'CCS (AHIMA)', 
      duration: '15 Days', 
      mode: 'Online/Offline', 
      icon: '📊',
      type: 'Medical Coding Course',
      overview: 'This comprehensive CCS (AHIMA) course is designed to provide you with industry-relevant skills and certification in medical coding.',
      learnings: [
        'Industry-standard practices and methodologies',
        'Hands-on practical experience',
        'Real-world case studies and projects',
        'Certification preparation'
      ],
      features: {
        quizzes: 'Evaluating understanding every weekend',
        assessment: 'Comprehensive quizzes (over 10) at the end of each course',
        support: 'WhatsApp Support & AI Assistance Available'
      }
    },
    { 
      id: 3, 
      name: 'SDS Surgery', 
      duration: '45 Days', 
      mode: 'Online/Offline', 
      icon: '🏥',
      type: 'Medical Coding Course',
      overview: 'This comprehensive SDS Surgery course is designed to provide you with industry-relevant skills and certification in surgical coding.',
      learnings: [
        'Industry-standard practices and methodologies',
        'Hands-on practical experience',
        'Real-world case studies and projects',
        'Certification preparation'
      ],
      features: {
        quizzes: 'Evaluating understanding every weekend',
        assessment: 'Comprehensive quizzes (over 10) at the end of each course',
        support: 'WhatsApp Support & AI Assistance Available'
      }
    },
    { 
      id: 4, 
      name: 'Home Health', 
      duration: '45 Days', 
      mode: 'Online/Offline', 
      icon: '🏠',
      type: 'Medical Coding Course',
      overview: 'This comprehensive Home Health course is designed to provide you with industry-relevant skills and certification in home health coding.',
      learnings: [
        'Industry-standard practices and methodologies',
        'Hands-on practical experience',
        'Real-world case studies and projects',
        'Certification preparation'
      ],
      features: {
        quizzes: 'Evaluating understanding every weekend',
        assessment: 'Comprehensive quizzes (over 10) at the end of each course',
        support: 'WhatsApp Support & AI Assistance Available'
      }
    },
    { 
      id: 5, 
      name: 'ED/EM Training', 
      duration: '30 Days', 
      mode: 'Online/Offline', 
      icon: '⚕️',
      type: 'Medical Coding Course',
      overview: 'This comprehensive ED/EM Training course is designed to provide you with industry-relevant skills and certification in emergency department coding.',
      learnings: [
        'Industry-standard practices and methodologies',
        'Hands-on practical experience',
        'Real-world case studies and projects',
        'Certification preparation'
      ],
      features: {
        quizzes: 'Evaluating understanding every weekend',
        assessment: 'Comprehensive quizzes (over 10) at the end of each course',
        support: 'WhatsApp Support & AI Assistance Available'
      }
    },
    { 
      id: 6, 
      name: 'IPDRG Coding', 
      duration: '60 Days', 
      mode: 'Online/Offline', 
      icon: '💾',
      type: 'Medical Coding Course',
      overview: 'This comprehensive IPDRG Coding course is designed to provide you with industry-relevant skills and certification in inpatient DRG coding.',
      learnings: [
        'Industry-standard practices and methodologies',
        'Hands-on practical experience',
        'Real-world case studies and projects',
        'Certification preparation'
      ],
      features: {
        quizzes: 'Evaluating understanding every weekend',
        assessment: 'Comprehensive quizzes (over 10) at the end of each course',
        support: 'WhatsApp Support & AI Assistance Available'
      }
    },
  ]

  const itCourses = apiItCourses.length > 0 ? apiItCourses : [
    {
      id: 101,
      name: 'Python',
      duration: '45 Days',
      mode: 'Online/Offline',
      icon: '💻',
      type: 'IT Course',
      overview: 'This comprehensive Python course is designed to provide you with industry-relevant skills and certification in programming.',
      learnings: defaultLearnings,
      features: defaultFeatures
    },
    {
      id: 102,
      name: 'Java',
      duration: '45 Days',
      mode: 'Online/Offline',
      icon: '💻',
      type: 'IT Course',
      overview: 'This comprehensive Java course is designed to provide you with industry-relevant skills and certification in programming.',
      learnings: defaultLearnings,
      features: defaultFeatures
    }
  ]

  const features = [
    { title: 'Certified Trainers', desc: 'AAPC, AHIMA, Oracle certified professionals with industry experience', icon: '👨‍🏫' },
    { title: 'Flexible Sessions', desc: 'Convenient scheduling to fit your lifestyle and work commitments', icon: '⏰' },
    { title: 'Hands-on Training', desc: 'Real case studies, projects, and practical experience', icon: '💼' },
    { title: 'Placement Assistance', desc: '95% placement rate with our industry partner network', icon: '🎯' },
    { title: 'Affordable Pricing', desc: 'Quality education at competitive rates with flexible payment options', icon: '💰' },
  ]

  return (
    <div className="min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900">
        <div className="absolute inset-0">
          {/* Background Image with Overlay */}
          <div 
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-20"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1920&q=80')",
              backgroundBlendMode: 'overlay'
            }}
          ></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-navy via-navy-dark to-black opacity-80"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI0YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAxNmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHptMCAyNGMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        </div>
        
        <div className="container mx-auto px-4 text-white relative z-10">
          <div className="text-center">
            {/* TechForge Academy Logo and Tagline */}
            <div className="flex justify-center items-center gap-3 mb-6 animate-slideDown">
              <div className="text-5xl">🔥</div>
              <div>
                <h1 className="text-4xl font-bold tracking-widest">Team Med Codes</h1>
                <p className="text-coral text-lg font-semibold">WE ARE - WE FOR</p>
              </div>
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 animate-slideUp leading-tight">
              Transform Your Career with <span className="block text-transparent bg-clip-text bg-gradient-to-r from-coral via-coral-light to-orange-400">Medical Coding Excellence</span>
            </h2>
            <p className="text-xl md:text-2xl mb-8 text-gray-300 animate-slideUp" style={{ animationDelay: '0.2s' }}>
              Industry-Certified Medical Coding Programs
            </p>
            <div className="space-x-4 flex flex-col md:flex-row justify-center gap-4 animate-slideUp" style={{ animationDelay: '0.4s' }}>
              <button
                onClick={() => scrollToSection('medical-courses')}
                className="px-8 py-4 bg-gradient-to-r from-coral to-coral-light text-white rounded-lg font-semibold hover:from-coral-dark hover:to-coral transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Explore Medical Courses
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white border-y border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '900+', label: 'Students Trained', icon: '🎓' },
              { value: '95%', label: 'Placement Rate', icon: '📈' },
              { value: '300+', label: 'Learning Hours', icon: '⏱️' },
              { value: '24/7', label: 'Student Support', icon: '💬' }
            ].map((stat, idx) => (
              <div key={idx} className="text-center group cursor-default animate-scaleIn" style={{ animationDelay: `${idx * 0.1}s` }}>
                <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">{stat.icon}</div>
                <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-navy to-coral mb-2">
                  {stat.value}
                </h3>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto">
          <div className="text-center mb-8 animate-slideDown">
            <div className="flex justify-center items-center gap-3 mb-4">
              <div className="text-4xl">🔥</div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Team Med Codes</h2>
            </div>
            <p className="text-xl text-coral font-semibold mb-4">WE ARE - WE FOR</p>
          </div>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto text-center animate-fadeIn leading-relaxed mb-6" style={{ animationDelay: '0.2s' }}>
            At Team Med Codes, we transform careers through industry-certified training in medical coding. Our expert faculty delivers hands-on learning with live classes, real-world projects, and comprehensive career support.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <div className="bg-white px-6 py-3 rounded-full shadow-md border border-coral">
              <span className="text-coral font-semibold">🏥 Medical Coding Certification</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md border border-coral">
              <span className="text-coral font-semibold">📚 Comprehensive Training</span>
            </div>
            <div className="bg-white px-6 py-3 rounded-full shadow-md border border-coral">
              <span className="text-coral font-semibold">👨‍💼 Career Development</span>
            </div>
          </div>
        </div>
      </section>

      {/* Medical Courses Section */}
      <section id="medical-courses" className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 animate-slideDown">Medical Coding Courses</h2>
          <p className="text-center text-gray-600 mb-4 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            Industry-Certified Training from AAPC & AHIMA Experts | TechForge Academy
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {medicalCourses.map((course, idx) => (
              <div 
                key={course.id} 
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 p-8 group border border-gray-100" 
                onMouseEnter={() => setHoveredCourse(course.id)}
                onMouseLeave={() => setHoveredCourse(null)}
                style={{ animation: `slideUp 0.6s ease-out ${idx * 0.1}s both` }}
              >
                <div className="text-6xl mb-4 transition-transform duration-300 group-hover:scale-110">{course.icon}</div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900 group-hover:text-coral transition-colors duration-300">{course.name}</h3>
                <div className="space-y-2 mb-6 text-gray-600">
                  <p className="flex items-center"><span className="mr-2">📅</span> {course.duration}</p>
                  <p className="flex items-center"><span className="mr-2">📍</span> {course.mode}</p>
                </div>
                <button 
                  onClick={() => setSelectedCourse(course)}
                  className="w-full bg-gradient-to-r from-coral to-coral-light text-white py-3 rounded-lg hover:from-coral-dark hover:to-coral transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-semibold"
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900 animate-slideDown">Why Choose Team Med Codes?</h2>
          <p className="text-center text-gray-600 mb-16 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
            Experience excellence in medical coding education
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 p-6 text-center group border border-gray-100"
                style={{ animation: `scaleIn 0.6s ease-out ${index * 0.1}s both` }}
              >
                <div className="text-5xl mb-4 transition-transform duration-300 group-hover:scale-110">{feature.icon}</div>
                <h3 className="text-lg font-bold mb-3 text-gray-900 group-hover:text-coral transition-colors duration-300">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-navy via-navy-light to-navy">
        <div className="container mx-auto">
          <div className="text-center text-white animate-slideUp">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Transform Your Career?</h2>
            <p className="text-xl mb-8 text-gray-200">Join 900+ students who have already started their journey with Team Med Codes</p>
            <Link 
              to="/contact" 
              className="inline-block px-10 py-4 bg-coral text-white rounded-lg font-bold hover:bg-coral-dark transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Enroll Now
            </Link>
          </div>
        </div>
      </section>

      {/* Course Detail Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4 animate-fadeIn" onClick={() => setSelectedCourse(null)}>
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-gradient-to-r from-navy to-navy-light text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-5xl mb-3">{selectedCourse.icon}</div>
                  <h2 className="text-3xl font-bold mb-2">{selectedCourse.name}</h2>
                  <p className="text-gray-200 text-lg">{selectedCourse.type}</p>
                </div>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all duration-300"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-8">
              {/* Course Overview */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Course Overview:</h3>
                <p className="text-gray-700 leading-relaxed">{selectedCourse.overview}</p>
              </div>

              {/* What You'll Learn */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">What You'll Learn:</h3>
                <ul className="space-y-3">
                  {selectedCourse.learnings.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-6 h-6 text-coral mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Course Highlights (if available) */}
              {selectedCourse.highlights && (
                <div className="mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">🌟 Key Highlights:</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedCourse.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-center bg-orange-50 rounded-lg p-3 border border-coral">
                        <svg className="w-5 h-5 text-coral mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700 text-sm font-medium">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Course Features */}
              <div className="mb-8 bg-gray-50 rounded-xl p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📅</span>
                    <div>
                      <p className="font-semibold text-gray-900">Duration:</p>
                      <p className="text-gray-700">{selectedCourse.duration}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📍</span>
                    <div>
                      <p className="font-semibold text-gray-900">Mode:</p>
                      <p className="text-gray-700">{selectedCourse.mode}</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📜</span>
                    <div>
                      <p className="font-semibold text-gray-900">Certification:</p>
                      <p className="text-gray-700">Industry Recognized</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">👥</span>
                    <div>
                      <p className="font-semibold text-gray-900">Batch Size:</p>
                      <p className="text-gray-700">Limited seats</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">📝</span>
                    <div>
                      <p className="font-semibold text-gray-900">Practice:</p>
                      <p className="text-gray-700">Weekly Quizzes</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <span className="text-2xl mr-3">✅</span>
                    <div>
                      <p className="font-semibold text-gray-900">Evaluation:</p>
                      <p className="text-gray-700">Final Assessment</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Features */}
              <div className="mb-8">
                <div className="space-y-3">
                  <div className="flex items-start bg-blue-50 p-4 rounded-lg">
                    <span className="text-2xl mr-3">📊</span>
                    <div>
                      <p className="font-semibold text-gray-900">Weekly Quizzes:</p>
                      <p className="text-gray-700">{selectedCourse.features.quizzes}</p>
                    </div>
                  </div>
                  <div className="flex items-start bg-purple-50 p-4 rounded-lg">
                    <span className="text-2xl mr-3">🎯</span>
                    <div>
                      <p className="font-semibold text-gray-900">Final Assessment:</p>
                      <p className="text-gray-700">{selectedCourse.features.assessment}</p>
                    </div>
                  </div>
                  <div className="flex items-start bg-green-50 p-4 rounded-lg">
                    <span className="text-2xl mr-3">💬</span>
                    <div>
                      <p className="font-semibold text-gray-900">Support:</p>
                      <p className="text-gray-700">{selectedCourse.features.support}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col md:flex-row gap-4">
                <button
                  onClick={() => setShowEnrollForm(true)}
                  className="flex-1 bg-gradient-to-r from-coral to-coral-light text-white py-4 rounded-lg font-bold hover:from-coral-dark hover:to-coral transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Enroll Now
                </button>
                <Link
                  to="/contact"
                  className="flex-1 bg-white border-2 border-coral text-coral py-4 rounded-lg font-bold hover:bg-orange-50 transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Request Info
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enrollment Form Modal */}
      {showEnrollForm && selectedCourse && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-[60] flex items-center justify-center p-4 animate-fadeIn" onClick={() => !formSubmitting && setShowEnrollForm(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-scaleIn" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-gradient-to-r from-navy to-navy-light text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold mb-1">Enroll in {selectedCourse.name}</h2>
                  <p className="text-gray-200">Fill in your details to complete enrollment</p>
                </div>
                <button 
                  onClick={() => !formSubmitting && setShowEnrollForm(false)}
                  disabled={formSubmitting}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-all duration-300 disabled:opacity-50"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-8">
              {formSuccess ? (
                <div className="text-center py-8 animate-scaleIn">
                  <div className="text-6xl mb-4">✅</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Enrollment Successful!</h3>
                  <p className="text-gray-600">We'll contact you shortly with more details.</p>
                </div>
              ) : (
                <form onSubmit={handleEnrollSubmit} className="space-y-6">
                  {/* Course Info Banner */}
                  <div className="bg-gradient-to-r from-orange-50 to-coral-light bg-opacity-30 border border-coral rounded-lg p-4">
                    <div className="flex items-center">
                      <span className="text-3xl mr-3">{selectedCourse.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-900">{selectedCourse.name}</p>
                        <p className="text-sm text-gray-600">{selectedCourse.duration} • {selectedCourse.mode}</p>
                      </div>
                    </div>
                  </div>

                  {/* Name Field */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={enrollFormData.name}
                      onChange={handleEnrollFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral focus:border-transparent transition-all duration-300"
                      placeholder="Enter your full name"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={enrollFormData.email}
                      onChange={handleEnrollFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral focus:border-transparent transition-all duration-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  {/* Phone Field */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={enrollFormData.phone}
                      onChange={handleEnrollFormChange}
                      required
                      pattern="[0-9]{10}"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral focus:border-transparent transition-all duration-300"
                      placeholder="10-digit mobile number"
                    />
                  </div>

                  {/* Education Field */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Educational Qualification <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="education"
                      value={enrollFormData.education}
                      onChange={handleEnrollFormChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral focus:border-transparent transition-all duration-300"
                    >
                      <option value="">Select your qualification</option>
                      <option value="high-school">High School</option>
                      <option value="undergraduate">Undergraduate</option>
                      <option value="graduate">Graduate</option>
                      <option value="postgraduate">Postgraduate</option>
                      <option value="diploma">Diploma</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Message Field */}
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Additional Information (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={enrollFormData.message}
                      onChange={handleEnrollFormChange}
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coral focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Any questions or special requirements?"
                    ></textarea>
                  </div>

                  {/* Terms and Conditions */}
                  <div className="flex items-start">
                    <input
                      type="checkbox"
                      required
                      className="mt-1 mr-3 w-4 h-4 text-coral border-gray-300 rounded focus:ring-coral"
                    />
                    <label className="text-sm text-gray-600">
                      I agree to the terms and conditions and consent to be contacted regarding this enrollment.
                    </label>
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setShowEnrollForm(false)}
                      disabled={formSubmitting}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={formSubmitting}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-coral to-coral-light text-white rounded-lg font-semibold hover:from-coral-dark hover:to-coral transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {formSubmitting ? (
                        <span className="flex items-center justify-center">
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Submitting...
                        </span>
                      ) : (
                        'Submit Enrollment'
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
