import React, { useState } from 'react';
import { X } from 'lucide-react';
import '../styles/h2o.css';
import { mockGallery } from '../mock';

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'Tout' },
    { id: 'wedding', label: 'Mariages' },
    { id: 'corporate', label: 'Corporate' },
    { id: 'event', label: 'Événements' },
    { id: 'video', label: 'Vidéo' }
  ];

  const filteredGallery = filter === 'all'
    ? mockGallery
    : mockGallery.filter(item => item.category === filter);

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o text-center">
          <h1 className="hero-title mb-4 fade-in-up">Notre Galerie</h1>
          <p className="body-large text-gray-600 max-w-2xl mx-auto fade-in-up">
            Découvrez nos réalisations en photographie et vidéo pour vos événements inoubliables
          </p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-white border-b">
        <div className="container-h2o">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === cat.id
                    ? 'bg-gradient-primary text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="gallery-grid">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                className="image-overlay-container cursor-pointer fade-in-up"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-80 object-cover image-zoom"
                />
                <div className="image-overlay">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="subsection-title text-white mb-2">{item.title}</h3>
                    <p className="caption-text text-white/90">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors duration-200"
            onClick={() => setSelectedImage(null)}
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full h-auto rounded-lg"
            />
            <div className="mt-6 text-center text-white">
              <h3 className="subsection-title text-white mb-2">{selectedImage.title}</h3>
              <p className="body-text text-white/80">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;
