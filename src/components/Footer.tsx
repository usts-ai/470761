import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socialLinks = [
    { name: 'Facebook', icon: 'F', color: 'from-blue-500 to-blue-600' },
    { name: 'Twitter', icon: 'T', color: 'from-sky-400 to-sky-500' },
    { name: 'LinkedIn', icon: 'L', color: 'from-blue-600 to-blue-700' },
    { name: 'Instagram', icon: 'I', color: 'from-pink-500 to-purple-500' },
  ];

  const footerLinks = {
    produit: ['Fonctionnalités', 'Tarifs', 'Sécurité', 'API'],
    entreprise: ['À propos', 'Blog', 'Carrières', 'Contact'],
    légal: ['Mentions légales', 'Politique de confidentialité', 'CGU', 'RGPD'],
  };

  return (
    <footer className="bg-gradient-to-br from-[#003366] via-[#004080] to-[#002244] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">C</span>
              </div>
              <span className="text-xl font-bold">ConnectApp</span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              La plateforme de mise en relation moderne pour connecter les utilisateurs par téléphone et chat en temps réel.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${social.color} flex items-center justify-center text-white font-bold shadow-lg hover:shadow-xl transition-shadow`}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
            >
              <h3 className="text-lg font-semibold mb-4 capitalize">{category}</h3>
              <ul className="space-y-2">
                {links.map((link, linkIndex) => (
                  <motion.li
                    key={link}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + linkIndex * 0.05 }}
                  >
                    <motion.a
                      href="#"
                      whileHover={{ x: 5, color: '#00C9FF' }}
                      className="text-gray-300 text-sm hover:text-[#00C9FF] transition-colors block"
                    >
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-gray-700 pt-8 mt-8"
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 ConnectApp. Tous droits réservés.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <motion.a
                href="#"
                whileHover={{ color: '#00C9FF' }}
                className="hover:text-[#00C9FF] transition-colors"
              >
                Cookies
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ color: '#00C9FF' }}
                className="hover:text-[#00C9FF] transition-colors"
              >
                Accessibilité
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
