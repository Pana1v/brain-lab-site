import React from 'react';
import { Brain, Target, Eye, Award, Users, Globe, BookOpen, Lightbulb } from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Target,
      title: 'Innovation',
      description: 'Pushing the boundaries of AI research with cutting-edge methodologies and novel approaches.'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Fostering interdisciplinary partnerships and knowledge sharing across academic and industry domains.'
    },
    {
      icon: Globe,
      title: 'Impact',
      description: 'Creating solutions that address real-world challenges and benefit society at large.'
    },
    {
      icon: BookOpen,
      title: 'Education',
      description: 'Training the next generation of AI researchers and practitioners through hands-on learning.'
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Research Excellence',
      description: '50+ peer-reviewed publications in top-tier conferences and journals'
    },
    {
      icon: Users,
      title: 'Student Success',
      description: '100+ students trained in AI/ML with successful industry placements'
    },
    {
      icon: Lightbulb,
      title: 'Innovation Patents',
      description: '15+ patents filed for novel AI algorithms and applications'
    },
    {
      icon: Globe,
      title: 'Global Recognition',
      description: 'International collaborations with leading universities and research institutions'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white/10 backdrop-blur-sm p-4 rounded-full w-24 h-24 mx-auto mb-8 flex items-center justify-center">
            <Brain className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About BRAIn Lab</h1>
          <p className="text-xl text-blue-100 leading-relaxed">
            The Brain-inspired Research in Artificial Intelligence (BRAIn) Lab at IIT Patna is dedicated to 
            advancing the frontiers of artificial intelligence through innovative research, cutting-edge technology, 
            and collaborative partnerships.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Target className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To conduct world-class research in artificial intelligence and machine learning, 
                fostering innovation that addresses complex societal challenges while training 
                the next generation of AI researchers and practitioners.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-4 rounded-full w-16 h-16 mb-6 flex items-center justify-center">
                <Eye className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To be a globally recognized center of excellence in AI research, driving 
                technological advancement and innovation that transforms industries and 
                improves the quality of human life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-4 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lab Director */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 px-8 py-6">
              <h2 className="text-2xl font-bold text-white">Lab Director</h2>
            </div>
            <div className="p-8">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
                <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-6 rounded-full">
                  <Users className="w-16 h-16 text-white" />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="text-3xl font-bold text-gray-900 mb-2">Dr. Atul Thakur</h3>
                  <p className="text-blue-600 font-semibold text-lg mb-4">Lab In-Charge & Principal Investigator</p>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    Dr. Atul Thakur leads the BRAIn Lab with extensive expertise in artificial intelligence, 
                    machine learning, and deep learning. With over 15 years of research experience, he has 
                    published numerous papers in prestigious journals and conferences, and has been instrumental 
                    in establishing collaborative research programs with leading institutions worldwide.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-blue-600">15+</div>
                      <div className="text-sm text-gray-600">Years Experience</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-blue-600">50+</div>
                      <div className="text-sm text-gray-600">Publications</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-blue-600">10+</div>
                      <div className="text-sm text-gray-600">Awards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Key Achievements</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-lg transition-shadow duration-300">
                  <div className="bg-gradient-to-br from-blue-600 to-blue-800 p-3 rounded-full w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 text-sm">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Get In Touch</h2>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
            <div className="grid md:grid-cols-2 gap-8 text-white">
              <div>
                <h3 className="text-xl font-semibold mb-4">Location</h3>
                <p className="text-blue-100">
                  Computer Science & Engineering Department<br />
                  Indian Institute of Technology Patna<br />
                  Bihta, Patna - 801106<br />
                  Bihar, India
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-4">Contact</h3>
                <p className="text-blue-100">
                  Email: atul@iitp.ac.in<br />
                  Phone: +91-612-302-8000<br />
                  Website: www.iitp.ac.in
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;