import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Logo and description */}
          <div>
            <div className="text-2xl font-bold mb-4">
              <span className="text-blue-400">Alex</span> Johnson
            </div>
            <p className="text-gray-400 leading-relaxed">
              Full-Stack Developer passionate about creating beautiful, 
              functional digital experiences.
            </p>
          </div>

          {/* Quick links */}
          <div className="text-center">
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-2 text-gray-400">
              <a href="#about" className="hover:text-blue-400 transition-colors duration-200">About</a>
              <a href="#skills" className="hover:text-blue-400 transition-colors duration-200">Skills</a>
              <a href="#projects" className="hover:text-blue-400 transition-colors duration-200">Projects</a>
              <a href="#experience" className="hover:text-blue-400 transition-colors duration-200">Experience</a>
              <a href="#contact" className="hover:text-blue-400 transition-colors duration-200">Contact</a>
              <a href="#" className="hover:text-blue-400 transition-colors duration-200">Resume</a>
            </div>
          </div>

          {/* Social links */}
          <div className="text-center md:text-right">
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex justify-center md:justify-end space-x-4 mb-4">
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition-colors duration-200"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition-colors duration-200"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="#"
                className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 transition-colors duration-200"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-gray-400 text-sm">
              alex.johnson@email.com
            </p>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center space-x-2">
            <span>© {currentYear} Alex Johnson. Made with</span>
            <Heart className="text-red-500" size={16} />
            <span>and lots of coffee</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;