import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Mail, Phone, MapPin, Instagram, Facebook, Linkedin } from 'lucide-react';
import '../styles/h2o.css';
import { mockContact } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-h2o">
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Camera className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl" style={{ fontFamily: 'var(--font-serif)' }}>
                  H2O
                </span>
                <span className="text-xs block text-gray-400" style={{ fontFamily: 'var(--font-sans)' }}>
                  full image
                </span>
              </div>
            </div>
            <p className="caption-text text-gray-400">
              Votre histoire mérite d'être racontée avec art et passion.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/galerie" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  Galerie
                </Link>
              </li>
              <li>
                <Link to="/services" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/apropos" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  À propos
                </Link>
              </li>
              <li>
                <Link to="/contact" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Contact
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-1 text-gray-400" />
                <a href={`mailto:${mockContact.email}`} className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  {mockContact.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-1 text-gray-400" />
                <a href={`tel:${mockContact.phone}`} className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                  {mockContact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-gray-400" />
                <span className="caption-text text-gray-400">
                  {mockContact.address}
                </span>
              </li>
            </ul>
          </div>

          {/* Social & Hours */}
          <div>
            <h4 className="font-semibold mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Suivez-nous
            </h4>
            <div className="flex gap-4 mb-6">
              <a
                href={`https://instagram.com/${mockContact.socials.instagram.replace('@', '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-primary transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`https://facebook.com/${mockContact.socials.facebook}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-primary transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={`https://linkedin.com/company/${mockContact.socials.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gradient-primary transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="caption-text text-gray-400">
              <p>{mockContact.hours.weekdays}</p>
              <p className="mt-1">{mockContact.hours.weekend}</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="caption-text text-gray-400">
              © {new Date().getFullYear()} H2O full image. Tous droits réservés.
            </p>
            <div className="flex gap-6">
              <Link to="/" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                Mentions légales
              </Link>
              <Link to="/" className="caption-text text-gray-400 hover:text-white transition-colors duration-200">
                Politique de confidentialité
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
