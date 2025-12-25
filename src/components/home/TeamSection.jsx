import React from 'react'

function TeamSection() {
  return (
    <>
    <div className='mt-35'>
        <div className="flex-1">
          <h2 className="text-4xl font-semibold mb-4 text-center">Our Expert Team</h2>
          <p className="text-lg text-gray-700 text-center">
            Our multidisciplinary team of mental health professionals is dedicated to providing compassionate, evidence-based care.
          </p>

         </div>
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-6 mt-22">
      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl flex flex-col gap-2">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1758887248912-03a0c34a2f41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY2MzI2NTg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Engaz Center"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="font-semibold text-xl text-left text-gray-900">Dr. Sarah Mitchell</h1>
        <p className="text-lg text-emerald-700 text-wrap text-left text-sm">Chief Psychiatrist</p>
        <p className="text-lg text-gray-500 text-wrap text-left text-sm  pb-5">MD, Board Certified in Psychiatry</p>
      </div>

      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl  flex flex-col gap-2">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1758273240403-052b3c99f636?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aGVyYXB5JTIwc2Vzc2lvbiUyMGNhbG18ZW58MXx8fHwxNzY2MzI2NTg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Engaz Center"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="font-semibold text-xl text-left text-gray-900">Dr. James Chen</h1>
        <p className="text-lg text-emerald-700 text-wrap text-left text-sm">Clinical Psychologist</p>
        <p className="text-lg text-gray-500 text-wrap text-left text-sm pb-5">PhD, Licensed Clinical Psychologist</p>
      </div>

      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl flex flex-col gap-2">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-lg shadow-lg">
          <img
            src="https://images.unsplash.com/photo-1758887248912-03a0c34a2f41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW50YWwlMjBoZWFsdGglMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzY2MzI2NTg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Engaz Center"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="font-semibold text-xl text-left text-gray-900">Dr. Emily Rodriguez</h1>
        <p className="text-lg text-emerald-700 text-wrap text-left text-sm">Therapist & Program Director</p>
        <p className="text-lg text-gray-500 text-wrap text-left text-sm  pb-5">LCSW, Trauma Specialist</p>
      </div>
      </div>

        <div className="mt-8 text-center">
        <a
            href="/team"
            className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded transition"
        >
            Meet all our Team
        </a>
        </div>
      </div>
    </>
  )
}

export default TeamSection