import React from 'react'
import AboutSection from '../components/home/AboutSection';
import ServicesSection from '../components/home/ServicesSection';
import TeamSection from '../components/home/TeamSection';
import TourSection from '../components/home/TourSection';



function Home() {
  return (
    <div>
      <div className="relative h-[600px] overflow-hidden mt-20">
        {/* Background Image */}
        <img
          src="https://images.unsplash.com/photo-1565262353342-6e919eab5b58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGhvc3BpdGFsJTIwbG9iYnl8ZW58MXx8fHwxNzY2MzI2NTg4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Peaceful hospital environment"
          className="w-full h-full object-cover"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-teal-900/80 to-teal-900/40"></div>

        {/* Text Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl text-white">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                Engaz Center
              </h1>
              <p className="text-lg md:text-xl mb-6">
                Providing compassionate mental health care in a peaceful environment.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button size="lg" className="bg-white text-teal-900 hover:bg-gray-400 hover:text-white hover:cursor-pointer font-bold py-2 px-4 rounded">
                  Book Consultation
                </button>
                <button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white/10 hover:cursor-pointer font-bold py-2 px-4 rounded">
                  Crisis Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    {/* About Section */}

    <AboutSection />
  

       {/* Services Section */}
    <ServicesSection />

      {/* Team Section */}
    <TeamSection />

      {/* Tour Section */}
    <TourSection />




    </div>
  );
}

export default Home;