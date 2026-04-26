import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-1">
            <Link to="/" className="text-3xl font-bold tracking-tighter text-white inline-block mb-6">
              YAB<span className="text-yab-primary">.</span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Excellence laitière depuis 1992. Des produits sains, savoureux et respectueux de l'environnement, conçus pour toute la famille.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-bold text-sm text-gray-300 hover:bg-yab-primary hover:text-white transition-all">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-bold text-sm text-gray-300 hover:bg-yab-primary hover:text-white transition-all">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center font-bold text-sm text-gray-300 hover:bg-yab-primary hover:text-white transition-all">
                X
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6">Univers</h4>
            <ul className="space-y-4">
              <li><Link to="/universe/frais" className="text-gray-400 hover:text-yab-primary transition-colors">Produits Frais</Link></li>
              <li><Link to="/universe/desserts" className="text-gray-400 hover:text-yab-primary transition-colors">Desserts</Link></li>
              <li><Link to="/universe/glaces" className="text-gray-400 hover:text-yab-primary transition-colors">Glaces & Sorbets</Link></li>
              <li><Link to="/universe/uht" className="text-gray-400 hover:text-yab-primary transition-colors">Laits UHT</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6">GIPA</h4>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-gray-400 hover:text-yab-primary transition-colors">Notre Histoire</Link></li>
              <li><Link to="/quality" className="text-gray-400 hover:text-yab-primary transition-colors">Engagements Qualité</Link></li>
              <li><Link to="/innovation" className="text-gray-400 hover:text-yab-primary transition-colors">Innovation</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-yab-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold uppercase tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start text-gray-400">
                <MapPin className="w-5 h-5 mr-3 text-yab-primary flex-shrink-0" />
                <span>Zone Industrielle<br />12345 Ville, Pays</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Phone className="w-5 h-5 mr-3 text-yab-primary flex-shrink-0" />
                <span>+00 123 456 789</span>
              </li>
              <li className="flex items-center text-gray-400">
                <Mail className="w-5 h-5 mr-3 text-yab-primary flex-shrink-0" />
                <span>contact@gipa.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} GIPA - YAB. Tous droits réservés.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/legal" className="hover:text-white transition-colors">Mentions Légales</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">Politique de Confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
