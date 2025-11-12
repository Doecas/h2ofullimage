import React from 'react';
import { Star, Quote } from 'lucide-react';
import '../styles/h2o.css';
import { mockTestimonials } from '../mock';

const Testimonials = () => {
  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o text-center">
          <h1 className="hero-title mb-4 fade-in-up">Témoignages</h1>
          <p className="body-large text-gray-600 max-w-2xl mx-auto fade-in-up">
            Ce que nos clients disent de notre travail
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockTestimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="card-h2o relative fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10">
                  <Quote className="w-16 h-16" style={{ color: 'var(--color-primary)' }} />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" style={{ color: 'var(--color-secondary)' }} />
                  ))}
                </div>

                {/* Content */}
                <p className="body-large mb-6 italic">"{testimonial.content}"</p>

                {/* Author */}
                <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold" style={{ fontFamily: 'var(--font-sans)', color: 'var(--color-dark)' }}>
                      {testimonial.name}
                    </h4>
                    <p className="caption-text">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section-spacing bg-gradient-primary text-white">
        <div className="container-h2o">
          <div className="text-center mb-12">
            <h2 className="section-title text-white mb-4">Ils nous font confiance</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '98%', label: 'Clients satisfaits' },
              { number: '4.9/5', label: 'Note moyenne' },
              { number: '95%', label: 'Clients récurrents' }
            ].map((stat, index) => (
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

      {/* CTA */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o text-center">
          <h2 className="section-title mb-4">Rejoignez nos clients satisfaits</h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto mb-8">
            Faites confiance à notre expertise pour capturer vos moments précieux
          </p>
          <a href="/contact" className="btn-primary">
            Contactez-nous
          </a>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
