import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, Camera, Heart } from 'lucide-react';
import '../styles/h2o.css';
import { mockAbout, mockServices } from '../mock';

const Home = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1756143058493-2d14887e41e6"
            alt="Professional Photography"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 container-h2o text-center text-white px-4">
          <h1 className="hero-title text-white mb-6 fade-in-up">
            Capturons vos moments
            <br />
            <span className="text-gradient" style={{
              background: 'linear-gradient(135deg, #0d9488 0%, #f97316 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              inoubliables
            </span>
          </h1>
          <p className="body-large text-gray-200 max-w-2xl mx-auto mb-8 fade-in-up" style={{ animationDelay: '0.2s' }}>
            Photographie & production audiovisuelle professionnelle pour vos mariages, événements corporate et spectacles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Link to="/galerie" className="btn-primary">
              Découvrir notre galerie
            </Link>
            <Link to="/contact" className="btn-outline" style={{ borderColor: 'white', color: 'white' }}>
              Demander un devis
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowRight className="w-6 h-6 text-white rotate-90" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="container-h2o">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {mockAbout.stats.map((stat, index) => (
              <div key={index} className="text-center fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-4xl md:text-5xl font-bold mb-2" style={{
                  fontFamily: 'var(--font-serif)',
                  background: 'linear-gradient(135deg, #0d9488 0%, #1e40af 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}>
                  {stat.number}
                </div>
                <div className="body-text">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Nos services</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Une expertise complète en photographie et vidéo pour tous vos besoins
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockServices.map((service, index) => (
              <div key={service.id} className="card-h2o fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center">
                    {service.icon === 'Camera' && <Camera className="w-6 h-6 text-white" />}
                    {service.icon === 'Heart' && <Heart className="w-6 h-6 text-white" />}
                  </div>
                </div>
                <h3 className="subsection-title mb-3">{service.title}</h3>
                <p className="body-text">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              Voir tous nos services
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="slide-in-left">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1532712938310-34cb3982ef74"
                  alt="Wedding"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1576280314550-773c50583407"
                  alt="Videography"
                  className="w-full h-64 object-cover rounded-lg mt-8"
                />
              </div>
            </div>

            <div className="fade-in-up">
              <h2 className="section-title mb-4">{mockAbout.subtitle}</h2>
              <p className="body-large mb-6">{mockAbout.description}</p>
              <p className="body-text mb-8">{mockAbout.mission}</p>
              <div className="flex gap-4">
                <Link to="/apropos" className="btn-primary">
                  En savoir plus
                </Link>
                <Link to="/contact" className="btn-outline">
                  Nous contacter
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-spacing bg-gradient-primary text-white">
        <div className="container-h2o text-center">
          <h2 className="section-title text-white mb-4">Prêt à immortaliser vos moments ?</h2>
          <p className="body-large text-white/90 max-w-2xl mx-auto mb-8">
            Contactez-nous dès aujourd'hui pour discuter de votre projet et obtenir un devis gratuit.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white text-[var(--color-primary)] rounded-lg font-semibold hover:shadow-xl transition-all duration-300"
          >
            Demander un devis gratuit
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
