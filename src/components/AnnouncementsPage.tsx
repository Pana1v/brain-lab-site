import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Calendar, Tag, AlertCircle, Megaphone, Users, Briefcase } from 'lucide-react';

interface Announcement {
  id: string;
  title: string;
  content: string;
  type: 'opening' | 'news' | 'event' | 'deadline';
  priority: 'low' | 'medium' | 'high';
  publishDate: string;
  expiryDate?: string;
  isActive: boolean;
  tags: string[];
}

const AnnouncementsPage: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [formData, setFormData] = useState<Omit<Announcement, 'id'>>({
    title: '',
    content: '',
    type: 'news',
    priority: 'medium',
    publishDate: new Date().toISOString().split('T')[0],
    expiryDate: '',
    isActive: true,
    tags: []
  });
  const [tagInput, setTagInput] = useState('');

  useEffect(() => {
    const savedAnnouncements = localStorage.getItem('brainlab-announcements');
    if (savedAnnouncements) {
      setAnnouncements(JSON.parse(savedAnnouncements));
    } else {
      // Initialize with sample announcements
      const sampleAnnouncements: Announcement[] = [
        {
          id: '1',
          title: 'PhD Position Available - Bio-inspired Robotics',
          content: 'We are seeking a motivated PhD candidate to work on bio-inspired robotics research. The position involves developing novel algorithms for robot locomotion inspired by biological systems. Candidates should have a strong background in robotics, control systems, or related fields.',
          type: 'opening',
          priority: 'high',
          publishDate: '2025-01-01',
          expiryDate: '2025-03-31',
          isActive: true,
          tags: ['PhD', 'Robotics', 'Bio-inspired', 'Research']
        },
        {
          id: '2',
          title: 'Research Paper Published in IEEE RA-L',
          content: 'Our latest research on magnetic microrobot manipulation has been published in IEEE Robotics and Automation Letters. The paper presents novel techniques for precise manipulation of biological cells using magnetic microrobots.',
          type: 'news',
          priority: 'medium',
          publishDate: '2024-12-15',
          isActive: true,
          tags: ['Publication', 'Microrobotics', 'IEEE']
        },
        {
          id: '3',
          title: 'Internship Opportunities - Summer 2025',
          content: 'BRAIn Lab is offering summer internship positions for undergraduate students interested in AI and robotics research. Interns will work on cutting-edge projects in machine learning, computer vision, and robotic systems.',
          type: 'opening',
          priority: 'medium',
          publishDate: '2025-01-10',
          expiryDate: '2025-04-30',
          isActive: true,
          tags: ['Internship', 'Summer', 'Undergraduate', 'AI', 'Robotics']
        }
      ];
      setAnnouncements(sampleAnnouncements);
      localStorage.setItem('brainlab-announcements', JSON.stringify(sampleAnnouncements));
    }
  }, []);

  const saveAnnouncements = (updatedAnnouncements: Announcement[]) => {
    setAnnouncements(updatedAnnouncements);
    localStorage.setItem('brainlab-announcements', JSON.stringify(updatedAnnouncements));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagInput.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    if (editingAnnouncement) {
      const updatedAnnouncements = announcements.map(a => 
        a.id === editingAnnouncement.id ? { ...formData, tags, id: editingAnnouncement.id } : a
      );
      saveAnnouncements(updatedAnnouncements);
      setEditingAnnouncement(null);
    } else {
      const newAnnouncement: Announcement = {
        ...formData,
        tags,
        id: Date.now().toString()
      };
      saveAnnouncements([...announcements, newAnnouncement]);
    }
    
    setFormData({
      title: '',
      content: '',
      type: 'news',
      priority: 'medium',
      publishDate: new Date().toISOString().split('T')[0],
      expiryDate: '',
      isActive: true,
      tags: []
    });
    setTagInput('');
    setShowForm(false);
  };

  const handleEdit = (announcement: Announcement) => {
    setEditingAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      type: announcement.type,
      priority: announcement.priority,
      publishDate: announcement.publishDate,
      expiryDate: announcement.expiryDate || '',
      isActive: announcement.isActive,
      tags: announcement.tags
    });
    setTagInput(announcement.tags.join(', '));
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this announcement?')) {
      const updatedAnnouncements = announcements.filter(a => a.id !== id);
      saveAnnouncements(updatedAnnouncements);
    }
  };

  const toggleActive = (id: string) => {
    const updatedAnnouncements = announcements.map(a => 
      a.id === id ? { ...a, isActive: !a.isActive } : a
    );
    saveAnnouncements(updatedAnnouncements);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'opening': return 'bg-green-100 text-green-800';
      case 'news': return 'bg-blue-100 text-blue-800';
      case 'event': return 'bg-purple-100 text-purple-800';
      case 'deadline': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'opening': return Briefcase;
      case 'news': return Megaphone;
      case 'event': return Calendar;
      case 'deadline': return AlertCircle;
      default: return Megaphone;
    }
  };

  const types = [
    { id: 'all', label: 'All Announcements', count: announcements.length },
    { id: 'opening', label: 'Job Openings', count: announcements.filter(a => a.type === 'opening').length },
    { id: 'news', label: 'News', count: announcements.filter(a => a.type === 'news').length },
    { id: 'event', label: 'Events', count: announcements.filter(a => a.type === 'event').length },
    { id: 'deadline', label: 'Deadlines', count: announcements.filter(a => a.type === 'deadline').length }
  ];

  const filteredAnnouncements = selectedType === 'all' 
    ? announcements 
    : announcements.filter(a => a.type === selectedType);

  const activeAnnouncements = filteredAnnouncements.filter(a => a.isActive);
  const sortedAnnouncements = activeAnnouncements.sort((a, b) => {
    // Sort by priority first, then by publish date
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    if (priorityOrder[a.priority as keyof typeof priorityOrder] !== priorityOrder[b.priority as keyof typeof priorityOrder]) {
      return priorityOrder[b.priority as keyof typeof priorityOrder] - priorityOrder[a.priority as keyof typeof priorityOrder];
    }
    return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Announcements & Openings</h1>
            <p className="text-gray-600 mt-2">Stay updated with the latest news and opportunities</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => {
                setShowForm(true);
                setEditingAnnouncement(null);
                setFormData({
                  title: '',
                  content: '',
                  type: 'news',
                  priority: 'medium',
                  publishDate: new Date().toISOString().split('T')[0],
                  expiryDate: '',
                  isActive: true,
                  tags: []
                });
                setTagInput('');
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Announcement</span>
            </button>
          )}
        </div>

        {/* Type Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3">
            {types.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2 ${
                  selectedType === type.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <span>{type.label}</span>
                <span className={`px-2 py-1 rounded-full text-xs ${
                  selectedType === type.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {type.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Announcement Form */}
        {showForm && isAuthenticated && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingAnnouncement ? 'Edit Announcement' : 'Add Announcement'}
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
                      Content
                    </label>
                    <textarea
                      value={formData.content}
                      onChange={(e) => setFormData({...formData, content: e.target.value})}
                      rows={6}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Type
                      </label>
                      <select
                        value={formData.type}
                        onChange={(e) => setFormData({...formData, type: e.target.value as Announcement['type']})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="news">News</option>
                        <option value="opening">Job Opening</option>
                        <option value="event">Event</option>
                        <option value="deadline">Deadline</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Priority
                      </label>
                      <select
                        value={formData.priority}
                        onChange={(e) => setFormData({...formData, priority: e.target.value as Announcement['priority']})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Publish Date
                      </label>
                      <input
                        type="date"
                        value={formData.publishDate}
                        onChange={(e) => setFormData({...formData, publishDate: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Expiry Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.expiryDate}
                      onChange={(e) => setFormData({...formData, expiryDate: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags (comma-separated)
                    </label>
                    <input
                      type="text"
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., PhD, Research, Robotics"
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="isActive"
                      checked={formData.isActive}
                      onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                      Active (visible to public)
                    </label>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>{editingAnnouncement ? 'Update Announcement' : 'Create Announcement'}</span>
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

        {/* Announcements List */}
        <div className="space-y-6">
          {sortedAnnouncements.map((announcement) => {
            const TypeIcon = getTypeIcon(announcement.type);
            const isExpired = announcement.expiryDate && new Date(announcement.expiryDate) < new Date();
            
            return (
              <div key={announcement.id} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 ${isExpired ? 'opacity-75' : ''}`}>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-full ${getTypeColor(announcement.type)}`}>
                        <TypeIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{announcement.title}</h3>
                        <div className="flex items-center space-x-3 mt-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(announcement.type)}`}>
                            {announcement.type.charAt(0).toUpperCase() + announcement.type.slice(1)}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(announcement.priority)}`}>
                            {announcement.priority.charAt(0).toUpperCase() + announcement.priority.slice(1)} Priority
                          </span>
                          {isExpired && (
                            <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                              Expired
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    {isAuthenticated && (
                      <div className="flex space-x-2">
                        <button
                          onClick={() => toggleActive(announcement.id)}
                          className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                            announcement.isActive
                              ? 'bg-green-100 text-green-800 hover:bg-green-200'
                              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                          }`}
                        >
                          {announcement.isActive ? 'Active' : 'Inactive'}
                        </button>
                        <button
                          onClick={() => handleEdit(announcement)}
                          className="text-blue-600 hover:text-blue-800 p-2"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(announcement.id)}
                          className="text-red-600 hover:text-red-800 p-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="text-gray-700 mb-4 leading-relaxed">{announcement.content}</p>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {announcement.tags.map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Published: {new Date(announcement.publishDate).toLocaleDateString()}</span>
                      </div>
                      {announcement.expiryDate && (
                        <div className="flex items-center space-x-1">
                          <AlertCircle className="w-4 h-4" />
                          <span>Expires: {new Date(announcement.expiryDate).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {sortedAnnouncements.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Megaphone className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {selectedType === 'all' ? 'No announcements yet' : `No ${selectedType} announcements`}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedType === 'all' 
                ? 'Start sharing updates by creating your first announcement'
                : 'Try selecting a different category or create new announcements'
              }
            </p>
            {isAuthenticated && selectedType === 'all' && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Create First Announcement
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnouncementsPage;