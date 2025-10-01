import React, { useState, useEffect } from 'react';
import { Plus, CreditCard as Edit2, Trash2, Save, X, Mail, Phone, MapPin, GraduationCap, Award, Users, User, Calendar } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: 'faculty' | 'phd' | 'masters' | 'bachelors' | 'interns' | 'staff';
  email: string;
  phone?: string;
  specialization: string;
  joinDate: string;
  graduationDate?: string;
  imageUrl?: string;
  bio?: string;
  isAlumni: boolean;
  currentPosition?: string;
}

const TeamPage: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAlumni, setShowAlumni] = useState(false);
  const [formData, setFormData] = useState<Omit<TeamMember, 'id'>>({
    name: '',
    role: '',
    category: 'phd',
    email: '',
    phone: '',
    specialization: '',
    joinDate: '',
    graduationDate: '',
    imageUrl: '',
    bio: '',
    isAlumni: false,
    currentPosition: ''
  });

  // Initialize with Dr. Atul Thakur as lab director
  useEffect(() => {
    const savedMembers = localStorage.getItem('brainlab-team');
    if (savedMembers) {
      setMembers(JSON.parse(savedMembers));
    } else {
      // Initialize with lab director and sample members
      const initialMembers: TeamMember[] = [
        {
          id: '1',
          name: 'Dr. Atul Thakur',
          role: 'Lab Director & Principal Investigator',
          category: 'faculty',
          email: 'athakur@iitp.ac.in',
          phone: '+91-611-523-3158',
          specialization: 'Bio-inspired Robotics, Microrobotics, Machine Learning',
          joinDate: '2012-09-01',
          imageUrl: 'https://www.iitp.ac.in/~athakur/Image.jpg',
          bio: 'Dr. Atul Thakur leads the BRAIn Lab with extensive expertise in artificial intelligence, machine learning, and robotics. He specializes in bio-inspired robotics, microrobotics, and machine learning applications in robotics.',
          isAlumni: false
        },
        {
          id: '2',
          name: 'Pritam Ojha',
          role: 'PhD Student',
          category: 'phd',
          email: 'pritam.ojha@iitp.ac.in',
          specialization: 'Anguilliform-inspired Robot Motion Planning',
          joinDate: '2020-07-01',
          bio: 'Working on trajectory planning and obstacle avoidance for fish-inspired underwater robots.',
          isAlumni: false
        },
        {
          id: '3',
          name: 'Yuvaraj Kamble',
          role: 'PhD Student',
          category: 'phd',
          email: 'yuvaraj.kamble@iitp.ac.in',
          specialization: 'Microrobotics and Cell Manipulation',
          joinDate: '2021-01-15',
          bio: 'Research focus on magnetic microrobots for biological cell manipulation and mechanophenotyping.',
          isAlumni: false
        },
        {
          id: '4',
          name: 'Dr. Dharmveer Agarwal',
          role: 'Former PhD Student',
          category: 'phd',
          email: 'dharmveer.agarwal@alumni.iitp.ac.in',
          specialization: 'Robotic Nonprehensile Magnetic Micromanipulation',
          joinDate: '2018-08-01',
          graduationDate: '2024-03-15',
          bio: 'Completed PhD on robotic nonprehensile magnetic micromanipulation of large microscopic biological objects.',
          isAlumni: true,
          currentPosition: 'Research Scientist at DRDO'
        },
        {
          id: '5',
          name: 'Dr. Aditi Raj',
          role: 'Former PhD Student',
          category: 'phd',
          email: 'aditi.raj@alumni.iitp.ac.in',
          specialization: 'Underwater Robot Trajectory Planning',
          joinDate: '2015-07-01',
          graduationDate: '2019-12-20',
          bio: 'PhD thesis on trajectory planning for underwater anguilliform-inspired robots operating in presence of ambient flow.',
          isAlumni: true,
          currentPosition: 'Assistant Professor at NIT Silchar'
        }
      ];
      setMembers(initialMembers);
      localStorage.setItem('brainlab-team', JSON.stringify(initialMembers));
    }
  }, []);

  const saveMembers = (updatedMembers: TeamMember[]) => {
    setMembers(updatedMembers);
    localStorage.setItem('brainlab-team', JSON.stringify(updatedMembers));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingMember) {
      const updatedMembers = members.map(m => 
        m.id === editingMember.id ? { ...formData, id: editingMember.id } : m
      );
      saveMembers(updatedMembers);
      setEditingMember(null);
    } else {
      const newMember: TeamMember = {
        ...formData,
        id: Date.now().toString()
      };
      saveMembers([...members, newMember]);
    }
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      role: '',
      category: 'phd',
      email: '',
      phone: '',
      specialization: '',
      joinDate: '',
      graduationDate: '',
      imageUrl: '',
      bio: '',
      isAlumni: false,
      currentPosition: ''
    });
  };

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member);
    setFormData({
      name: member.name,
      role: member.role,
      category: member.category,
      email: member.email,
      phone: member.phone || '',
      specialization: member.specialization,
      joinDate: member.joinDate,
      graduationDate: member.graduationDate || '',
      imageUrl: member.imageUrl || '',
      bio: member.bio || '',
      isAlumni: member.isAlumni,
      currentPosition: member.currentPosition || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this team member?')) {
      const updatedMembers = members.filter(m => m.id !== id);
      saveMembers(updatedMembers);
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'faculty': return 'bg-purple-100 text-purple-800';
      case 'phd': return 'bg-blue-100 text-blue-800';
      case 'masters': return 'bg-green-100 text-green-800';
      case 'bachelors': return 'bg-yellow-100 text-yellow-800';
      case 'interns': return 'bg-orange-100 text-orange-800';
      case 'staff': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'faculty': return Award;
      case 'phd': return GraduationCap;
      case 'masters': return GraduationCap;
      case 'bachelors': return GraduationCap;
      case 'interns': return Users;
      case 'staff': return User;
      default: return User;
    }
  };

  const currentMembers = members.filter(m => !m.isAlumni);
  const alumniMembers = members.filter(m => m.isAlumni);

  const displayMembers = showAlumni ? alumniMembers : currentMembers;
  const filteredMembers = selectedCategory === 'all' 
    ? displayMembers 
    : displayMembers.filter(m => m.category === selectedCategory);

  const categories = [
    { id: 'all', label: 'All Members', count: displayMembers.length },
    { id: 'faculty', label: 'Faculty', count: displayMembers.filter(m => m.category === 'faculty').length },
    { id: 'phd', label: 'PhD Students', count: displayMembers.filter(m => m.category === 'phd').length },
    { id: 'masters', label: 'Masters Students', count: displayMembers.filter(m => m.category === 'masters').length },
    { id: 'bachelors', label: 'Bachelors Students', count: displayMembers.filter(m => m.category === 'bachelors').length },
    { id: 'interns', label: 'Interns', count: displayMembers.filter(m => m.category === 'interns').length },
    { id: 'staff', label: 'Staff', count: displayMembers.filter(m => m.category === 'staff').length }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Team Members</h1>
            <p className="text-gray-600 mt-2">Meet the brilliant minds behind BRAIn Lab</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => {
                setShowForm(true);
                setEditingMember(null);
                resetForm();
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Member</span>
            </button>
          )}
        </div>

        {/* Alumni Toggle */}
        <div className="mb-6">
          <div className="flex space-x-4">
            <button
              onClick={() => {
                setShowAlumni(false);
                setSelectedCategory('all');
              }}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                !showAlumni
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Current Members ({currentMembers.length})
            </button>
            <button
              onClick={() => {
                setShowAlumni(true);
                setSelectedCategory('all');
              }}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                showAlumni
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Alumni ({alumniMembers.length})
            </button>
          </div>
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

        {/* Team Member Form */}
        {showForm && isAuthenticated && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingMember ? 'Edit Team Member' : 'Add Team Member'}
                  </h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Role/Position
                      </label>
                      <input
                        type="text"
                        value={formData.role}
                        onChange={(e) => setFormData({...formData, role: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., PhD Student, Research Assistant"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value as TeamMember['category']})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="faculty">Faculty</option>
                        <option value="phd">PhD Student</option>
                        <option value="masters">Masters Student</option>
                        <option value="bachelors">Bachelors Student</option>
                        <option value="interns">Intern</option>
                        <option value="staff">Staff</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Join Date
                      </label>
                      <input
                        type="date"
                        value={formData.joinDate}
                        onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Specialization/Research Area
                    </label>
                    <input
                      type="text"
                      value={formData.specialization}
                      onChange={(e) => setFormData({...formData, specialization: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="e.g., Computer Vision, Machine Learning"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Profile Image URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({...formData, imageUrl: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com/photo.jpg"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio (Optional)
                    </label>
                    <textarea
                      value={formData.bio}
                      onChange={(e) => setFormData({...formData, bio: e.target.value})}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Brief description about the member..."
                    />
                  </div>

                  <div className="flex items-center space-x-3">
                    <input
                      type="checkbox"
                      id="isAlumni"
                      checked={formData.isAlumni}
                      onChange={(e) => setFormData({...formData, isAlumni: e.target.checked})}
                      className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <label htmlFor="isAlumni" className="text-sm font-medium text-gray-700">
                      Alumni (Graduated/Left)
                    </label>
                  </div>

                  {formData.isAlumni && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Graduation Date
                        </label>
                        <input
                          type="date"
                          value={formData.graduationDate}
                          onChange={(e) => setFormData({...formData, graduationDate: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Current Position
                        </label>
                        <input
                          type="text"
                          value={formData.currentPosition}
                          onChange={(e) => setFormData({...formData, currentPosition: e.target.value})}
                          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., Assistant Professor at XYZ University"
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>{editingMember ? 'Update Member' : 'Add Member'}</span>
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

        {/* Team Members Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => {
            const CategoryIcon = getCategoryIcon(member.category);
            return (
              <div key={member.id} className={`bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden ${member.isAlumni ? 'opacity-90' : ''}`}>
                <div className="relative">
                  {member.imageUrl ? (
                    <img
                      src={member.imageUrl}
                      alt={member.name}
                      className="w-full h-48 object-cover"
                    />
                  ) : (
                    <div className="w-full h-48 bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                      <User className="w-16 h-16 text-white" />
                    </div>
                  )}
                  {member.isAlumni && (
                    <div className="absolute top-4 left-4">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Alumni
                      </span>
                    </div>
                  )}
                  {isAuthenticated && (
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <button
                        onClick={() => handleEdit(member)}
                        className="bg-white text-blue-600 p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(member.id)}
                        className="bg-white text-red-600 p-2 rounded-full shadow-lg hover:bg-gray-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryColor(member.category)} flex items-center space-x-1`}>
                      <CategoryIcon className="w-3 h-3" />
                      <span>{member.category.charAt(0).toUpperCase() + member.category.slice(1)}</span>
                    </span>
                  </div>

                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm mb-4">{member.specialization}</p>

                  {member.bio && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-3">{member.bio}</p>
                  )}

                  {member.isAlumni && member.currentPosition && (
                    <div className="mb-4 p-3 bg-yellow-50 rounded-lg">
                      <p className="text-sm text-yellow-800">
                        <strong>Current Position:</strong> {member.currentPosition}
                      </p>
                    </div>
                  )}

                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span className="truncate">{member.email}</span>
                    </div>
                    {member.phone && (
                      <div className="flex items-center space-x-2">
                        <Phone className="w-4 h-4" />
                        <span>{member.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>
                        Joined {new Date(member.joinDate).toLocaleDateString()}
                        {member.graduationDate && ` - Graduated ${new Date(member.graduationDate).toLocaleDateString()}`}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Users className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {selectedCategory === 'all' 
                ? `No ${showAlumni ? 'alumni' : 'current'} members yet` 
                : `No ${selectedCategory} ${showAlumni ? 'alumni' : 'members'}`}
            </h3>
            <p className="text-gray-500 mb-6">
              {selectedCategory === 'all' 
                ? `Start building your ${showAlumni ? 'alumni network' : 'team'} by adding the first member`
                : 'Try selecting a different category or add new members'
              }
            </p>
            {isAuthenticated && selectedCategory === 'all' && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Add First Member
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeamPage;