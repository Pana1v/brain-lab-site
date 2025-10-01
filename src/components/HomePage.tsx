import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Award, Users, Beaker, Target, BookOpen, ExternalLink, Plus, Edit2, Trash2, Save, X } from 'lucide-react';

interface ResearchPaper {
  id: string;
  title: string;
  journal: string;
  year: string;
  authors: string;
  doi: string;
  featured: boolean;
}

interface HomePageProps {
  isAuthenticated?: boolean;
}

const HomePage: React.FC<HomePageProps> = ({ isAuthenticated = false }) => {
  const [papers, setPapers] = useState<ResearchPaper[]>([]);
  const [showPaperForm, setShowPaperForm] = useState(false);
  const [editingPaper, setEditingPaper] = useState<ResearchPaper | null>(null);
  const [paperFormData, setPaperFormData] = useState<Omit<ResearchPaper, 'id'>>({
    title: '',
    journal: '',
    year: '',
    authors: '',
    doi: '',
    featured: false
  });

  const stats = [
    { label: 'Active Projects', value: '15+', icon: Beaker },
    { label: 'Research Papers', value: '50+', icon: Award },
    { label: 'Team Members', value: '25+', icon: Users },
    { label: 'Collaborations', value: '10+', icon: Target },
  ];

  const researchAreas = [
    'Bio-inspired Robotics',
    'Microrobotics',
    'Machine Learning',
    'Computer Vision',
    'Natural Language Processing',
    'Control Systems',
    'Data Science',
    'Neural Networks'
  ];

  useEffect(() => {
    const savedPapers = localStorage.getItem('brainlab-papers');
    if (savedPapers) {
      setPapers(JSON.parse(savedPapers));
    } else {
      // Initialize with sample papers
      const initialPapers: ResearchPaper[] = [
        {
          id: '1',
          title: "Minimally invasive microrobotic system for mechanophenotyping of live zebrafish embryos",
          journal: "Journal of Micro-Bio Robotics",
          year: "2025",
          authors: "Kamble, Y., Raj, A. & Thakur, A.",
          doi: "10.1007/s12213-025-00186-3",
          featured: true
        },
        {
          id: '2',
          title: "Gait Parameter Tuning Using Bayesian Optimization for an Alligator Inspired Amphibious Robot",
          journal: "Defence Science Journal",
          year: "2023",
          authors: "Thakur, A.",
          doi: "10.14429/dsj.73.18315",
          featured: true
        },
        {
          id: '3',
          title: "Deep learning the sound of boiling for advance prediction of boiling crisis",
          journal: "Cell Reports Physical Science",
          year: "2021",
          authors: "Sinha, K. N. R., Kumar, V., Kumar, N., Thakur, A., Raj, R.",
          doi: "10.1016/j.xcrp.2021.100382",
          featured: true
        },
        {
          id: '4',
          title: "Fish-inspired robots: design, sensing, actuation, and autonomy—a review of research",
          journal: "Bioinspiration & Biomimetics",
          year: "2016",
          authors: "Raj, A., and Thakur, A.",
          doi: "10.1088/1748-3190/11/3/031001",
          featured: true
        }
      ];
      setPapers(initialPapers);
      localStorage.setItem('brainlab-papers', JSON.stringify(initialPapers));
    }
  }, []);

  const savePapers = (updatedPapers: ResearchPaper[]) => {
    setPapers(updatedPapers);
    localStorage.setItem('brainlab-papers', JSON.stringify(updatedPapers));
  };

  const handlePaperSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingPaper) {
      const updatedPapers = papers.map(p => 
        p.id === editingPaper.id ? { ...paperFormData, id: editingPaper.id } : p
      );
      savePapers(updatedPapers);
      setEditingPaper(null);
    } else {
      const newPaper: ResearchPaper = {
        ...paperFormData,
        id: Date.now().toString()
      };
      savePapers([...papers, newPaper]);
    }
    resetPaperForm();
    setShowPaperForm(false);
  };

  const resetPaperForm = () => {
    setPaperFormData({
      title: '',
      journal: '',
      year: '',
      authors: '',
      doi: '',
      featured: false
    });
  };

  const handleEditPaper = (paper: ResearchPaper) => {
    setEditingPaper(paper);
    setPaperFormData({
      title: paper.title,
      journal: paper.journal,
      year: paper.year,
      authors: paper.authors,
      doi: paper.doi,
      featured: paper.featured
    });
    setShowPaperForm(true);
  };

  const handleDeletePaper = (id: string) => {
    if (confirm('Are you sure you want to delete this paper?')) {
      const updatedPapers = papers.filter(p => p.id !== id);
      savePapers(updatedPapers);
    }
  };

  const toggleFeatured = (id: string) => {
    const updatedPapers = papers.map(p => 
      p.id === id ? { ...p, featured: !p.featured } : p
    );
    savePapers(updatedPapers);
  };

  const featuredPapers = papers.filter(p => p.featured).slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Welcome to <span className="bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">BRAIn Lab</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Pioneering research in Bio-inspired Robotics and Artificial Intelligence at the Indian Institute of Technology, Patna
            </p>
          </div>
          
          {/* Lab Director Card */}
          <div className="flex justify-center mb-16">
            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl w-full">
              <div className="flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-8">
                <img
                  src="https://www.iitp.ac.in/~athakur/Image.jpg"
                  alt="Dr. Atul Thakur"
                  className="w-32 h-32 rounded-full object-cover border-4 border-blue-100"
                />
                <div className="text-center md:text-left flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Dr. Atul Thakur</h3>
                  <p className="text-blue-600 font-semibold text-lg mb-2">Associate Professor & Lab Director</p>
                  <p className="text-gray-600 font-medium mb-4">Associate Director for School of Robotics, NAMTECH</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>athakur@iitp.ac.in</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>R115 Block 3, IIT Patna</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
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
      </section>

      {/* Featured Research Papers */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <div className="text-center flex-1">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Research Publications</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Explore some of our recent breakthrough research in bio-inspired robotics, microrobotics, and machine learning
              </p>
            </div>
            {isAuthenticated && (
              <button
                onClick={() => {
                  setShowPaperForm(true);
                  setEditingPaper(null);
                  resetPaperForm();
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2 ml-8"
              >
                <Plus className="w-5 h-5" />
                <span>Add Paper</span>
              </button>
            )}
          </div>

          {/* Paper Form Modal */}
          {showPaperForm && isAuthenticated && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-900">
                      {editingPaper ? 'Edit Research Paper' : 'Add Research Paper'}
                    </h2>
                    <button
                      onClick={() => setShowPaperForm(false)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  <form onSubmit={handlePaperSubmit} className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Paper Title
                      </label>
                      <input
                        type="text"
                        value={paperFormData.title}
                        onChange={(e) => setPaperFormData({...paperFormData, title: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Journal/Conference
                        </label>
                        <input
                          type="text"
                          value={paperFormData.journal}
                          onChange={(e) => setPaperFormData({...paperFormData, journal: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Year
                        </label>
                        <input
                          type="text"
                          value={paperFormData.year}
                          onChange={(e) => setPaperFormData({...paperFormData, year: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="2024"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Authors
                      </label>
                      <input
                        type="text"
                        value={paperFormData.authors}
                        onChange={(e) => setPaperFormData({...paperFormData, authors: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Author 1, Author 2, Thakur, A."
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        DOI
                      </label>
                      <input
                        type="text"
                        value={paperFormData.doi}
                        onChange={(e) => setPaperFormData({...paperFormData, doi: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="10.1000/journal.doi"
                        required
                      />
                    </div>

                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={paperFormData.featured}
                        onChange={(e) => setPaperFormData({...paperFormData, featured: e.target.checked})}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <label htmlFor="featured" className="text-sm font-medium text-gray-700">
                        Feature on homepage
                      </label>
                    </div>

                    <div className="flex space-x-4">
                      <button
                        type="submit"
                        className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                      >
                        <Save className="w-5 h-5" />
                        <span>{editingPaper ? 'Update Paper' : 'Add Paper'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowPaperForm(false)}
                        className="px-8 py-3 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {featuredPapers.map((paper, index) => (
              <div key={paper.id} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="bg-blue-100 p-2 rounded-full">
                      <BookOpen className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <span className="inline-block bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium mb-2">
                        {paper.year}
                      </span>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 leading-tight">{paper.title}</h3>
                    </div>
                  </div>
                  {isAuthenticated && (
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => toggleFeatured(paper.id)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          paper.featured
                            ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {paper.featured ? 'Featured' : 'Feature'}
                      </button>
                      <button
                        onClick={() => handleEditPaper(paper)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePaper(paper.id)}
                        className="text-red-600 hover:text-red-800 p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
                <p className="text-blue-600 font-semibold mb-2">{paper.journal}</p>
                <p className="text-gray-600 text-sm mb-3">{paper.authors}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">DOI: {paper.doi}</span>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            ))}
          </div>
          
          {featuredPapers.length === 0 && (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <BookOpen className="w-16 h-16 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No featured papers yet</h3>
              <p className="text-gray-500 mb-6">
                Add research papers and mark them as featured to display them here
              </p>
              {isAuthenticated && (
                <button
                  onClick={() => setShowPaperForm(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Add First Paper
                </button>
              )}
            </div>
          )}

          <div className="text-center mt-8">
            <p className="text-gray-600 mb-4">
              For a comprehensive list of publications, visit Dr. Thakur's 
              <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 font-medium ml-1">
                Google Scholar profile
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Research Areas</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {researchAreas.map((area, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-blue-200"
              >
                <h3 className="text-center font-semibold text-gray-800">{area}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-8">Our Mission</h2>
          <p className="text-xl text-blue-100 leading-relaxed mb-8">
            To advance the frontiers of bio-inspired robotics and artificial intelligence through innovative research, 
            fostering collaboration between academia and industry, and training the next generation of researchers 
            who will shape the future of robotics and automation technology.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
            <p className="text-blue-100 italic">
              "Our research spans from microscopic cell manipulation using magnetic microrobots to large-scale 
              bio-inspired amphibious robots, always drawing inspiration from nature's ingenious solutions."
            </p>
            <p className="text-white font-semibold mt-2">- Dr. Atul Thakur</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;