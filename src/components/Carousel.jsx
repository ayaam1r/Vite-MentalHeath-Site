import { useState } from "react";

export function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const rooms = [
    {
      title: "Peaceful Therapy Room",
      caption: "A calm, inviting space designed for your mental well-being.",
      image: "https://images.unsplash.com/photo-1759216853310-7d315a1fd07d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      title: "Hospital Bedroom Comfort",
      caption: "Private, comfortable bedrooms for rest and recovery.",
      image: "https://images.unsplash.com/photo-1563932127565-699eeea1e17a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      title: "Meditation Room Calm",
      caption: "A serene environment to reflect, meditate, and heal.",
      image: "https://images.unsplash.com/photo-1505191419261-8ccbb5ac8f93?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    },
    {
      title: "Common Lounge Area",
      caption: "Bright and airy communal space for relaxation and socializing.",
      image: "https://images.unsplash.com/photo-1578112010316-b44c50d27b2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
    }
  ];

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % rooms.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + rooms.length) % rooms.length);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Tour Our Facility</h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Explore our healing spaces designed with comfort, calm, and care in mind.
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl mb-12">
          <img
            src={rooms[currentIndex].image}
            alt={rooms[currentIndex].title}
            className="w-full h-[450px] object-cover transition-all duration-700 ease-in-out"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <h3 className="text-3xl font-semibold mb-2">{rooms[currentIndex].title}</h3>
            <p className="text-lg text-gray-200 max-w-3xl">{rooms[currentIndex].caption}</p>
          </div>

          {/* Navigation */}
          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-4 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            &#10094;
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-4 -translate-y-1/2 w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition"
          >
            &#10095;
          </button>

          {/* Progress Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {rooms.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentIndex ? "w-8 bg-white" : "w-2 bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Thumbnail Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-5xl mx-auto">
          {rooms.map((room, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`relative rounded-lg overflow-hidden transition-transform ${
                idx === currentIndex ? "ring-4 ring-emerald-600 scale-105 shadow-lg" : "opacity-70 hover:opacity-100 hover:scale-105"
              }`}
            >
              <img src={room.image} alt={room.title} className="w-full h-32 object-cover" />
              <div className="absolute inset-0 bg-black/30 flex items-end p-2">
                <p className="text-white text-sm font-medium">{room.title}</p>
              </div>
            </button>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center bg-emerald-600 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-3xl mb-4">Experience Our Healing Environment in Person</h3>
          <p className="text-xl text-teal-100 mb-6 max-w-2xl mx-auto">
            Visit our facility and see the spaces designed to help you heal and relax.
          </p>
          <a href="/tour" className="bg-white text-emerald-600 font-semibold py-2 px-6 rounded hover:bg-gray-400 hover:cursor-pointer hover:text-white transition">
            Get a full tour
          </a>
        </div>
      </div>
    </section>
  );
}

export default Carousel
