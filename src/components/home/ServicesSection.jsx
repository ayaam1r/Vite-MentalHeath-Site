import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBrain, faUser, faUserGroup, faCapsules, faHouse, faClock } from '@fortawesome/free-solid-svg-icons';

function ServicesSection() {
  return (
    <>
      <div className="py-20 px-4 mt-25">
      <div className="flex flex-col sm:flex-row items-center gap-8 max-w-6xl mx-auto">
        {/* Text */}
        <div className="flex-1">
          <h2 className="text-4xl font-semibold mb-4 text-center">Our Services</h2>
          <p className="text-lg text-gray-700 text-center">
            We offer a full spectrum of mental health services designed to support you at every stage of your recovery journey.
          </p>

        </div>
  
      </div>
    </div>

    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-6">
      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl hover:border-emerald-200 flex flex-col gap-3">
        <FontAwesomeIcon icon={faBrain} className="text-emerald-600  bg-emerald-200 text-2xl font-bold py-2 px-4 rounded" />
        <h1 className="font-semibold text-xl text-left text-gray-900">Psychiatric Evaluation</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Comprehensive assessments by board-certified psychiatrists to diagnose and develop treatment plans.</p>
      </div>

      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl hover:border-emerald-200 flex flex-col gap-3">
        <FontAwesomeIcon icon={faUser} className="text-emerald-600  bg-emerald-200 text-2xl font-bold py-2 px-4 rounded" />
        <h1 className="font-semibold text-xl text-left text-gray-900">Individual Therapy</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">One-on-one counseling sessions using evidence-based therapies like CBT, DBT, and psychodynamic therapy.</p>
      </div>

      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl hover:border-emerald-200 flex flex-col gap-3">
        <FontAwesomeIcon icon={faUserGroup} className="text-emerald-600  bg-emerald-200 text-2xl font-bold py-2 px-4 rounded " />
        <h1 className="font-semibold text-xl text-left text-gray-900">Group Therapy</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Supportive group sessions that foster connection, understanding, and shared healing experiences.</p>
      </div>

      
      <div className="border-2 border-gray-300 shadow-blue-200 hover:border-emerald-200 py-2 px-4 rounded-2xl  flex flex-col gap-3">
        <FontAwesomeIcon icon={faCapsules} className="text-emerald-600  bg-emerald-200 text-2xl font-bold py-2 px-4 rounded " />
        <h1 className="font-semibold text-xl text-left text-gray-900">Medication Management</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Expert psychiatric medication evaluation, prescription, and ongoing monitoring for optimal results.</p>
      </div>

        <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl hover:border-emerald-200 flex flex-col gap-3">
        <FontAwesomeIcon icon={faHouse} className="text-emerald-600 bg-emerald-200 text-2xl font-bold py-2 px-4 rounded " />
        <h1 className="font-semibold text-xl text-left text-gray-900">Inpatient Care</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">24/7 intensive treatment in a safe, structured environment for patients requiring hospitalization.</p>
      </div>


        <div className="border-2 border-gray-300 hover:border-emerald-200 shadow-blue-200 py-2 px-4 rounded-2xl  flex flex-col gap-3">
        <FontAwesomeIcon icon={faClock} className="text-emerald-600  bg-emerald-200 text-2xl font-bold py-2 px-4 rounded " />
        <h1 className="font-semibold text-xl text-left text-gray-900">Outpatient Programs</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Flexible treatment options including partial hospitalization and intensive outpatient programs.</p>
      </div>

    </div>

    <div className="mt-8 text-center">
  <a
    href="/services"
    className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded transition"
  >
    Learn More about our Services
  </a>
</div>
</>
  )
}

export default ServicesSection