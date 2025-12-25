import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHeart as faHeartRegular, faUser as faUserRegular, faFutbol as faFutbolRegular } from '@fortawesome/free-regular-svg-icons';

function AboutSection() {
  return (
    <>
      <div className="py-20 px-4">
      <div className="flex flex-col sm:flex-row items-center gap-8 max-w-6xl mx-auto">
        {/* Text */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-4">Leading Mental Health Care for Over 25 Years</h2>
          <p className="text-lg text-gray-700">
At Serenity Haven, we understand that mental health is just as important as physical health. Our comprehensive treatment programs combine evidence-based therapies with holistic approaches to address the whole person. <br></br> <br></br>

We specialize in treating depression, anxiety, bipolar disorder, PTSD, and other mental health conditions. Our multidisciplinary team works collaboratively to create individualized treatment plans that promote lasting recovery. <br></br><br></br>

With state-of-the-art facilities and a commitment to dignity and respect, we provide the highest standard of psychiatric care in a healing environment.          </p>
         {/* Learn More Button */}
      <a
        href="/about" // or use React Router <Link to="/about">
        className="inline-block mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded transition"
      >
        Learn More
      </a>
        </div>

        {/* Image */}
        <div className="flex-1">
          <img
            src="/src/assets/about-2.jpg"
            alt="Engaz Center"
            className="w-full h-auto rounded-lg object-cover shadow-lg"
          />
        </div>
      </div>
    </div>

    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4 sm:px-6">
      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl flex flex-col gap-3">
        <FontAwesomeIcon icon={faHeartRegular} className="text-emerald-600 bg-emerald-200 text-2xl font-bold py-2 px-4 rounded " />
        <h1 className="font-semibold text-xl text-left text-gray-900">Compassionate Care</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Every patient receives personalized, empathetic treatment tailored to their unique needs.</p>
      </div>

      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl  flex flex-col gap-3">
        <FontAwesomeIcon icon={faFutbolRegular} className="text-emerald-600 bg-emerald-200 text-2xl font-bold py-2 px-4 rounded" />
        <h1 className="font-semibold text-xl text-left text-gray-900">Safe Environment</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Every patient receives personalized, empathetic treatment tailored to their unique needs.</p>
      </div>

      <div className="border-2 border-gray-300 shadow-blue-200 py-2 px-4 rounded-2xl  flex flex-col gap-3">
        <FontAwesomeIcon icon={faUserRegular} className="text-emerald-600 bg-emerald-200 text-2xl font-bold py-2 px-4 rounded " />
        <h1 className="font-semibold text-xl text-left text-gray-900">Expert Team</h1>
        <p className="text-lg text-gray-700 text-wrap text-left">Every patient receives personalized, empathetic treatment tailored to their unique needs.</p>
      </div>

    </div>
    </>

  )
}

export default AboutSection