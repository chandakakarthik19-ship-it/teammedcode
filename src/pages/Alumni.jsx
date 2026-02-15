import { useState, useEffect } from 'react'
import axios from 'axios'

export default function Alumni() {
  const [alumni, setAlumni] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAlumni()
  }, [])

  const fetchAlumni = async () => {
    try {
      const response = await axios.get('/api/alumni')
      setAlumni(response.data)
    } catch (err) {
      console.error('Failed to fetch alumni:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block h-12 w-12 animate-spin rounded-full border-4 border-blue-300 border-t-blue-600"></div>
        <p className="mt-4 text-gray-600">Loading alumni stories...</p>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen py-12 px-4">
      {/* Header */}
      <div className="container mx-auto mb-16">
        <h1 className="section-title text-center animate-slideUp">Gallery & Alumni Success Stories</h1>
        <p className="text-center text-gray-600 mt-4 animate-slideUp" style={{ animationDelay: '0.1s' }}>
          Celebrating Success, One Story at a Time - Glimpse into alumni achievements
        </p>
      </div>
      
      {alumni.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Alumni stories coming soon!</p>
        </div>
      ) : (
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {alumni.map((person, idx) => (
              <div 
                key={person._id} 
                className="card-hover overflow-hidden"
                style={{ animation: `slideUp 0.6s ease-out ${idx * 0.1}s both` }}
              >
                <div className="h-32 bg-gradient-to-r from-indigo-600 via-blue-500 to-cyan-400 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute -top-10 -right-10 w-32 h-32 bg-white rounded-full"></div>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:gradient-text">{person.name}</h3>
                  <p className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent font-bold text-sm mb-4">
                    {person.course}
                  </p>
                  <p className="text-gray-600 text-sm mb-6 italic leading-relaxed">
                    "{person.testimonial}"
                  </p>
                  
                  {person.currentCompany && (
                    <div className="border-t pt-4">
                      <p className="text-sm text-gray-600">
                        <span className="font-semibold">Currently at:</span> {person.currentCompany}
                      </p>
                      {person.currentPosition && (
                        <p className="text-sm text-gray-600">
                          <span className="font-semibold">Position:</span> {person.currentPosition}
                        </p>
                      )}
                    </div>
                  )}
                  
                  <p className="text-xs text-gray-500 mt-4">
                    Graduated: {new Date(person.graduationDate).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Success Stats */}
      {alumni.length > 0 && (
        <div className="mt-20">
          <div className="container mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Impact by Numbers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card-hover p-8 text-center animate-scaleIn">
                <div className="text-5xl font-bold gradient-text mb-4">{alumni.length}+</div>
                <p className="text-gray-600 text-lg">Alumni Success Stories</p>
              </div>
              <div className="card-hover p-8 text-center animate-scaleIn" style={{ animationDelay: '0.1s' }}>
                <div className="text-5xl font-bold gradient-text mb-4">95%</div>
                <p className="text-gray-600 text-lg">Successful Placements</p>
              </div>
              <div className="card-hover p-8 text-center animate-scaleIn" style={{ animationDelay: '0.2s' }}>
                <div className="text-5xl font-bold gradient-text mb-4">50+</div>
                <p className="text-gray-600 text-lg">Industry Partners</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
