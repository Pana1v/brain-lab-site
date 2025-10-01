import React from 'react';
import { MapPin, Phone, Mail, Clock, Building, Users, Award, Globe } from 'lucide-react';

const ContactsPage: React.FC = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: 'Address',
      details: [
        'Mechanical Engineering Department',
        'Indian Institute of Technology Patna',
        'Bihta, Patna - 801106',
        'Bihar, India'
      ]
    },
    {
      icon: Phone,
      title: 'Phone',
      details: ['+91-611-523-3158']
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['athakur@iitp.ac.in', 'atul.thakur@gmail.com']
    },
    {
      icon: Clock,
      title: 'Office Hours',
      details: ['Monday - Friday: 9:00 AM - 6:00 PM', 'Saturday: 9:00 AM - 1:00 PM']
    }
  ];

  const labStats = [
    { icon: Users, label: 'Team Members', value: '25+' },
    { icon: Award, label: 'Research Papers', value: '50+' },
    { icon: Building, label: 'Active Projects', value: '15+' },
    { icon: Globe, label: 'Collaborations', value: '10+' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            Get in touch with the BRAIn Lab team for research collaborations, 
            academic inquiries, or partnership opportunities.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-3 rounded-full w-12 h-12 mb-4 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{info.title}</h3>
                  <div className="space-y-1">
                    {info.details.map((detail, idx) => (
                      <p key={idx} className="text-gray-600 text-sm">{detail}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lab Director Contact */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-6">
              <h2 className="text-2xl font-bold text-white">Lab Director</h2>
            </div>
            <div className="p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <img
                  src="https://www.iitp.ac.in/~athakur/Image.jpg"
                  alt="Dr. Atul Thakur"
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                />
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Dr. Atul Thakur</h3>
                  <p className="text-blue-600 font-semibold text-lg mb-2">Associate Professor & Lab Director</p>
                  <p className="text-gray-600 font-medium mb-4">Associate Director for School of Robotics, NAMTECH (Initiative of ArcelorMittal)</p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <Mail className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">athakur@iitp.ac.in</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <Phone className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">+91-611-523-3158</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <MapPin className="w-4 h-4 text-gray-500" />
                      <span className="text-gray-600">R115 Block 3 Academic Area, IIT Patna</span>
                    </div>
                  </div>
                  <p className="text-gray-600 leading-relaxed">
                    Dr. Atul Thakur leads the BRAIn Lab with extensive expertise in bio-inspired robotics, 
                    microrobotics, and machine learning. He specializes in developing innovative robotic 
                    systems and their applications in various domains. Currently on leave till September 2025 
                    serving as Associate Director for School of Robotics at NAMTECH.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-16">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-6">
              <h2 className="text-2xl font-bold text-white">Location</h2>
            </div>
            <div className="p-8">
              <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8947!2d85.1376!3d25.6093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed59457b4d6e63%3A0x8b5b5b5b5b5b5b5b!2sIndian%20Institute%20of%20Technology%20Patna!5e0!3m2!1sen!2sin!4v1635000000000!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-lg"
                ></iframe>
              </div>
              <div className="mt-6 grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Directions</h3>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li>• 35 km from Patna Junction Railway Station</li>
                    <li>• 45 km from Jay Prakash Narayan International Airport</li>
                    <li>• Regular bus services from Patna city</li>
                    <li>• Taxi and auto-rickshaw services available</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Nearby Landmarks</h3>
                  <ul className="space-y-2 text-gray-600 text-sm">
                    <li>• Bihta Railway Station (5 km)</li>
                    <li>• Patna-Arrah Highway (NH-30)</li>
                    <li>• Bihta Bus Stand (3 km)</li>
                    <li>• Local markets and restaurants nearby</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Lab Statistics */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">Lab at a Glance</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {labStats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Research Collaboration</h2>
          <p className="text-xl text-blue-100 leading-relaxed mb-8">
            We welcome collaborations with academic institutions, industry partners, and research organizations. 
            Our expertise spans multiple domains in AI, robotics, and machine learning.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Bio-inspired Robotics',
              'Microrobotics',
              'Machine Learning',
              'Computer Vision',
              'Control Systems',
              'Automation',
              'Data Science',
              'Neural Networks'
            ].map((area, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-white font-medium"
              >
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactsPage;