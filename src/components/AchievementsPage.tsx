import React, { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit2, Trash2, Save, X, Calendar, Award, Trophy, Medal, Star, Target, Users, BookOpen } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  category: 'award' | 'publication' | 'grant' | 'recognition' | 'milestone';
  date: string;
  organization?: string;
  amount?: string;
  recipient: string;
  imageUrl?: string;
  link?: string;
}

const AchievementsPage: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAchievement, setEditingAchievement] = useState<Achievement | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [formData, setFormData] = useState<Omit<Achievement, 'id'>>({
    title: '',
    description: '',
    category: 'award',
    date: '',
    organization: '',
    amount: '',
    recipient: '',
    imageUrl: '',
    link: ''
  });

  useEffect(() => {
    const savedAchievements = localStorage.getItem('brainlab-achievements');
    if (savedAchievements) {
      setAchievements(JSON.parse(savedAchievements));
    } else {
      // Initialize with sample achievements
      const sampleAchievements: Achievement[] = [
        {
          id: '1',
          title: 'SERB Early Career Research Award',
          description: 'Received the prestigious SERB Early Career Research Award for outstanding research in bio-inspired robotics and artificial intelligence.',
          category: 'award',
          date: '2023-03-15',
          organization: 'Science and Engineering Research Board (SERB), Govt. of India',
          amount: '₹25,00,000',
          recipient: 'Dr. Atul Thakur',
          imageUrl: 'https://images.pexels.com/photos/5905709/pexels-photo-5905709.jpeg?auto=compress&cs=tinysrgb&w=800'
        },
        {
          id: '2',
          title: 'IEEE RA-L Publication',
          description: 'Research paper on "Minimally invasive microrobotic system for mechanophenotyping of live zebrafish embryos" published in IEEE Robotics and Automation Letters.',
          category: 'publication',
          date: '2024-12-01',
          organization: 'IEEE Robotics and Automation Letters',
          recipient: 'Kamble, Y., Raj, A. & Thakur, A.',
          link: 'https://doi.org/10.1109/LRA.2024.example'
        },
        {
          id: '3',
          title: 'DST-INSPIRE Faculty Award',
          description: 'Awarded the DST-INSPIRE Faculty Award for exceptional research potential in the field of robotics and automation.',
          category: 'recognition',
          date: '2020-08-10',
          organization: 'Department of Science and Technology, Govt. of India',
          amount: '₹35,00,000',
          recipient: 'Dr. Atul Thakur'
        },
        {
          id: '4',
          title: 'Best Paper Award - ICRA 2022',
          description: 'Received the Best Paper Award at the International Conference on Robotics and Automation for research on bio-inspired locomotion.',
          category: 'award',
          date: '2022-05-25',
          organization: 'IEEE International Conference on Robotics and Automation',
          recipient: 'Dr. Atul Thakur and Team'
        },
        {
          id: '5',
          title: '50+ Research Publications Milestone',
          description: 'Achieved the milestone of 50+ peer-reviewed research publications in top-tier journals and conferences.',
          category: 'milestone',
          date: '2024-01-01',
          recipient: 'BRAIn Lab Team'
        }
      ];
      setAchievements(sampleAchievements);
      localStorage.setItem('brainlab-achievements', JSON.stringify(sampleAchievements));
    }
  }, []);

  const saveAchievements = (updatedAchievements: Achievement[]) => {
    setAchievements(updatedAchievements);
    localStorage.setItem('brainlab-achievements', JSON.stringify(updatedAchievements));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingAchievement) {
      const updatedAchievements = achievements.map(a => 
        a.id === editingAchievement.id ? { ...formData, id: editingAchievement.id } : a
      );
      saveAchievements(updatedAchievements);
      setEditingAchievement(null);
    } else {
      const newAchievement: Achievement = {
        ...formData,
        id: Date.now().toString()
      };
      saveAchievements([...achievements, newAchievement]);
    }
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'award',
      date: '',
      organization: '',
      amount: '',
      recipient: '',
      imageUrl: '',
      link: ''
    });
  };

  const handleEdit = (achievement: Achievement) => {
    setEditingAchievement(achievement);
    setFormData({
      title: achievement.title,
      description: achievement.description,
      category: achievement.category,
      date: achievement.date,
      organization: achievement.organization || '',
      amount: achievement.amount || '',
      recipient: achievement.recipient,
      imageUrl: achievement.imageUrl || '',
      link: achievement.link || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this achievement?')) {
      const updatedAchievements = achievements.filter(a => a.id !== id);
      saveAchievements(updatedAchievements);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'award': return 'bg-yellow-100 text-yellow-800';
      case 'publication': return 'bg-blue-100 text-blue-800';
      case 'grant': return 'bg-green-100 text-green-800';
      case 'recognition': return 'bg-purple-100 text-purple-800';
      case 'milestone': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'award': return Trophy;
      case 'publication': return BookOpen;
      case 'grant': return Target;
      case 'recognition': return Medal;
      case 'milestone': return Star;
      default: return Award;
    }
  };

  const categories = [
    { id: 'all', label: 'All Achievements', count: achievements.length },
    { id: 'award', label: 'Awards', count: achievements.filter(a => a.category === 'award').length },
    { id: 'publication', label: 'Publications', count: achievements.filter(a => a.category === 'publication').length },
    { id: 'grant', label: 'Grants', count: achievements.filter(a => a.category === 'grant').length },
    { id: 'recognition', label: 'Recognition', count: achievements.filter(a => a.category === 'recognition').length },
    { id: 'milestone', label: 'Milestones', count: achievements.filter(a => a.category === 'milestone').length }
  ];

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === selectedCategory);

  const sortedAchievements = filteredAchievements.sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Achievements & Recognition</h1>
            <p className="text-gray-600 mt-2">Celebrating our research excellence and milestones</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => {
                setShowForm(true);
                setEditingAchievement(null);
                resetForm();
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Achievement</span>
            </button>
          )}
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  selectedCategory === category.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{category.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Achievement Form */}
        {showForm && isAuthenticated && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingAchievement ? 'Edit Achievement' : 'Add Achievement'}
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={4}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value as Achievement['category']})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="award">Award</option>
                        <option value="publication">Publication</option>
                        <option value="grant">Grant</option>
                        <option value="recognition">Recognition</option>
                        <option value="milestone">Milestone</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Date
                      </label>
                      <input
                        type="date"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Recipient
                    </label>
                    <input
                      type="text"
                      value={formData.recipient}
                      onChange={(e) => setFormData({...formData, recipient: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., Dr. Atul Thakur, BRAIn Lab Team"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Organization (Optional)
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({...formData, organization: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., SERB, IEEE, DST"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Amount (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.amount}
                        onChange={(e) => setFormData({...formData, amount: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., ₹25,00,000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Link (Optional)
                      </label>
                      <input
                        type="url"
                        value={formData.link}
                        onChange={(e) => setFormData({...formData, link: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="https://example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Image URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>{editingAchievement ? 'Update Achievement' : 'Add Achievement'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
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

        {/* Achievements Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedAchievements.map((achievement) => {
            const CategoryIcon = getCategoryIcon(achievement.category);
            return (
              <div key={achievement.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden">
                {achievement.imageUrl && (
                  <img
                    src={achievement.imageUrl}
                    alt={achievement.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-3 flex-1">
                      <div className={`p-2 rounded-full ${getCategoryColor(achievement.category)}`}>
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(achievement.category)} mb-2`}>
                          {achievement.category.charAt(0).toUpperCase() + achievement.category.slice(1)}
                        </span>
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-2">{achievement.title}</h3>
                      </div>
                    </div>
                    {isAuthenticated && (
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => handleEdit(achievement)}
                          className="text-blue-600 hover:text-blue-800 p-1"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(achievement.id)}
                          className="text-red-600 hover:text-red-800 p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-3">{achievement.description}</p>

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(achievement.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="w-4 h-4" />
                      <span>{achievement.recipient}</span>
                    </div>
                    {achievement.organization && (
                      <p className="font-medium text-blue-600">{achievement.organization}</p>
                    )}
                    {achievement.amount && (
                      <p className="font-semibold text-green-600">{achievement.amount}</p>
                    )}
                    {achievement.link && (
                      <a
                        href={achievement.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-medium inline-flex items-center space-x-1"
                      >
                        <span>View Details</span>
                        <Award className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {sortedAchievements.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Trophy className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {selectedCategory === 'all' ? 'No achievements yet' : `No ${selectedCategory} achievements`}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedCategory === 'all' 
                ? 'Start showcasing your accomplishments by adding your first achievement'
                : 'Try selecting a different category or add new achievements'
              }
            </p>
            {isAuthenticated && selectedCategory === 'all' && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Add First Achievement
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AchievementsPage;