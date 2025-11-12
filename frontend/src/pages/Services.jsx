import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Briefcase, Music, Film, Check } from 'lucide-react';
import '../styles/h2o.css';
import { mockServices } from '../mock';

const Services = () => {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Camera':
        return <Camera className="w-8 h-8 text-white" />;
      case 'Briefcase':
        return <Briefcase className="w-8 h-8 text-white" />;
      case 'Music':
        return <Music className="w-8 h-8 text-white" />;
      case 'Film':
        return <Film className="w-8 h-8 text-white" />;
      default:
        return <Camera className="w-8 h-8 text-white" />;
    }
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o text-center">
          <h1 className="hero-title mb-4 fade-in-up">Nos Services</h1>
          <p className="body-large text-gray-600 max-w-2xl mx-auto fade-in-up">
            Des solutions audiovisuelles complètes adaptées à vos besoins
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="space-y-16">
            {mockServices.map((service, index) => (
              <div
                key={service.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center fade-in-up`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Image */}
                <div className={index % 2 === 0 ? 'order-1' : 'order-1 lg:order-2'}>
                  <div className="image-overlay-container h-96">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover image-zoom"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 0 ? 'order-2' : 'order-2 lg:order-1'}>
                  <div className="mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mb-4">
                      {getIcon(service.icon)}
                    </div>
                  </div>
                  <h2 className="section-title mb-4">{service.title}</h2>
                  <p className="body-large mb-6">{service.description}</p>
                  
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                        <span className="body-text">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="btn-primary">
                    Demander un devis
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Notre processus</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Une méthode prouvée pour des résultats exceptionnels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Consultation',
                description: 'Discussion de vos besoins et objectifs'
              },
              {
                step: '02',
                title: 'Planification',
                description: 'Création d\'un plan détaillé personnalisé'
              },
              {
                step: '03',
                title: 'Production',
                description: 'Capture professionnelle de vos moments'
              },
              {
                step: '04',
                title: 'Livraison',
                description: 'Post-production et livraison rapide'
              }
            ].map((item, index) => (
              <div key={index} className="card-h2o text-center fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div
                  className="text-6xl font-bold mb-4"
                  style={{
                    fontFamily: 'var(--font-serif)',
                    background: 'linear-gradient(135deg, #0d9488 0%, #1e40af 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {item.step}
                </div>
                <h3 className="subsection-title mb-2">{item.title}</h3>
                <p className="body-text">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing bg-gradient-primary text-white">
        <div className="container-h2o text-center">
          <h2 className="section-title text-white mb-4">Discutons de votre projet</h2>
          <p className="body-large text-white/90 max-w-2xl mx-auto mb-8">
            Chaque projet est unique. Contactez-nous pour un devis personnalisé.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-white text-[var(--color-primary)] rounded-lg font-semibold hover:shadow-xl transition-all duration-300"
          >
            Obtenir un devis gratuit
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
