import React from 'react';
import { Brain, Code, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Lab Info */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-3 rounded-xl">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">BRAIn Lab</h3>
                <p className="text-gray-400">IIT Patna</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4 leading-relaxed">
              Brain-inspired Research in Artificial Intelligence Lab at Indian Institute of Technology Patna. 
              Pioneering research in bio-inspired robotics, microrobotics, and machine learning.
            </p>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Mechanical Engineering Department, IIT Patna, Bihta, Bihar - 801106</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>athakur@iitp.ac.in</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+91-611-523-3158</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Research Projects</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Publications</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Team Members</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Gallery</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Announcements</a></li>
            </ul>
          </div>

          {/* Research Areas */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Research Areas</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Bio-inspired Robotics</li>
              <li>Microrobotics</li>
              <li>Machine Learning</li>
              <li>Computer Vision</li>
              <li>Control Systems</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              <p>&copy; {currentYear} BRAIn Lab, Indian Institute of Technology Patna. All rights reserved.</p>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Site developed by</span>
              <a 
                href="https://www.linkedin.com/in/panavraaj/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-1 text-blue-400 font-medium hover:text-blue-300 transition-colors group"
              >
                <Code className="w-4 h-4" />
                <span>Panav Arpit Raaj</span>
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;