import React from 'react';
import { Award, Heart, Users, Target } from 'lucide-react';
import '../styles/h2o.css';
import { mockAbout } from '../mock';

const About = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o text-center">
          <h1 className="hero-title mb-4 fade-in-up">À propos de nous</h1>
          <p className="body-large text-gray-600 max-w-2xl mx-auto fade-in-up">
            {mockAbout.subtitle}
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="fade-in-up">
              <h2 className="section-title mb-6">Notre histoire</h2>
              <p className="body-large mb-6">{mockAbout.description}</p>
              <p className="body-text mb-8">{mockAbout.mission}</p>
              
              {/* Values */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Heart, label: 'Passion' },
                  { icon: Award, label: 'Excellence' },
                  { icon: Users, label: 'Écoute' },
                  { icon: Target, label: 'Précision' }
                ].map((value, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                    <div className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center">
                      <value.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-semibold" style={{ fontFamily: 'var(--font-sans)' }}>
                      {value.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="slide-in-left">
              <img
                src="https://images.unsplash.com/photo-1495745966610-2a67f2297e5e"
                alt="About H2O"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-spacing bg-gradient-primary text-white">
        <div className="container-h2o">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {mockAbout.stats.map((stat, index) => (
              <div key={index} className="text-center fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-5xl font-bold mb-2 text-white" style={{ fontFamily: 'var(--font-serif)' }}>
                  {stat.number}
                </div>
                <div className="body-text text-white/90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Notre équipe</h2>
            <p className="body-large text-gray-600 max-w-2xl mx-auto">
              Des professionnels passionnés au service de votre projet
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {mockAbout.team.map((member, index) => (
              <div key={index} className="card-h2o fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover rounded-lg mb-6"
                />
                <h3 className="subsection-title mb-2">{member.name}</h3>
                <p className="font-medium mb-3" style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-sans)' }}>
                  {member.role}
                </p>
                <p className="body-text">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment & Expertise */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1513031300226-c8fb12de9ade"
                alt="Professional Equipment"
                className="w-full h-96 object-cover rounded-2xl shadow-xl"
              />
            </div>

            <div className="order-1 lg:order-2 fade-in-up">
              <h2 className="section-title mb-6">Équipement professionnel</h2>
              <p className="body-large mb-6">
                Nous utilisons du matériel haut de gamme pour garantir la meilleure qualité d'image et de son.
              </p>
              <ul className="space-y-3">
                {[
                  'Caméras professionnelles Full Frame',
                  'Objectifs premium Carl Zeiss & Canon L',
                  'Stabilisateurs et drones 4K',
                  'Éclairage studio professionnel',
                  'Systèmes audio de qualité broadcast',
                  'Suite de post-production avancée'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-bold">✓</span>
                    </div>
                    <span className="body-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
