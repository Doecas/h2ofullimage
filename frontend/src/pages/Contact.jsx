import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import '../styles/h2o.css';
import { mockContact } from '../mock';
import { toast } from '../hooks/use-toast';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock submission
    toast({
      title: "Message envoyé !",
      description: "Nous vous répondrons dans les 24h. Merci !",
    });
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      eventType: '',
      eventDate: '',
      message: ''
    });
  };

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-spacing bg-gray-50">
        <div className="container-h2o text-center">
          <h1 className="hero-title mb-4 fade-in-up">Contactez-nous</h1>
          <p className="body-large text-gray-600 max-w-2xl mx-auto fade-in-up">
            Discutons de votre projet. Nous sommes impatients de vous rencontrer !
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="section-spacing">
        <div className="container-h2o">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8 fade-in-up">
              <div>
                <h2 className="section-title mb-6">Informations de contact</h2>
                <p className="body-large text-gray-600 mb-8">
                  N'hésitez pas à nous contacter par téléphone, email ou via le formulaire. Nous vous répondrons dans les plus brefs délais.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <div className="card-h2o flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Email</h3>
                    <a href={`mailto:${mockContact.email}`} className="body-text text-[var(--color-primary)] hover:underline">
                      {mockContact.email}
                    </a>
                  </div>
                </div>

                <div className="card-h2o flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Téléphone</h3>
                    <a href={`tel:${mockContact.phone}`} className="body-text text-[var(--color-primary)] hover:underline">
                      {mockContact.phone}
                    </a>
                  </div>
                </div>

                <div className="card-h2o flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Adresse</h3>
                    <p className="body-text">{mockContact.address}</p>
                  </div>
                </div>

                <div className="card-h2o flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ fontFamily: 'var(--font-sans)' }}>Horaires</h3>
                    <p className="body-text">{mockContact.hours.weekdays}</p>
                    <p className="body-text">{mockContact.hours.weekend}</p>
                    <p className="body-text">{mockContact.hours.sunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="fade-in-up" style={{ animationDelay: '0.2s' }}>
              <div className="card-h2o">
                <h3 className="subsection-title mb-6">Demande de devis</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="name" className="block body-text font-medium mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-200"
                      placeholder="Votre nom"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block body-text font-medium mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-200"
                        placeholder="votre@email.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block body-text font-medium mb-2">
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-200"
                        placeholder="+33 6 12 34 56 78"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="eventType" className="block body-text font-medium mb-2">
                        Type d'événement *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-200"
                      >
                        <option value="">Sélectionnez</option>
                        <option value="mariage">Mariage</option>
                        <option value="corporate">Corporate</option>
                        <option value="concert">Concert / Spectacle</option>
                        <option value="commercial">Publicité / Commercial</option>
                        <option value="autre">Autre</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="eventDate" className="block body-text font-medium mb-2">
                        Date souhaitée
                      </label>
                      <input
                        type="date"
                        id="eventDate"
                        name="eventDate"
                        value={formData.eventDate}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block body-text font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] transition-all duration-200 resize-none"
                      placeholder="Décrivez votre projet..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full btn-primary flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    Envoyer la demande
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-gray-200">
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--color-primary)' }} />
            <p className="body-text text-gray-600">Google Maps emplacement</p>
            <p className="caption-text text-gray-500 mt-2">{mockContact.address}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
