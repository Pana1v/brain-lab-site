import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X, Calendar, User, Tag, FolderOpen, Filter } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  status: 'ongoing' | 'completed';
  lead: string;
  startDate: string;
  endDate?: string;
  category: string;
  tags: string[];
  funding?: string;
  collaborators?: string[];
}

const ProjectsPage: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [formData, setFormData] = useState<Omit<Project, 'id'>>({
    title: '',
    description: '',
    status: 'ongoing',
    lead: '',
    startDate: '',
    endDate: '',
    category: '',
    tags: [],
    funding: '',
    collaborators: []
  });
  const [tagInput, setTagInput] = useState('');
  const [collaboratorInput, setCollaboratorInput] = useState('');

  const predefinedTags = [
    'Machine Learning', 'Deep Learning', 'Computer Vision', 'Robotics',
    'Bio-inspired', 'Microrobotics', 'Control Systems', 'Automation',
    'Data Science', 'Neural Networks', 'AI', 'IoT', 'Sensors'
  ];

  useEffect(() => {
    const savedProjects = localStorage.getItem('brainlab-projects');
    if (savedProjects) {
      setProjects(JSON.parse(savedProjects));
    } else {
      // Initialize with sample projects
      const sampleProjects: Project[] = [
        {
          id: '1',
          title: 'Bio-inspired Amphibious Robot Development',
          description: 'Development of an alligator-inspired amphibious robot capable of locomotion both on land and in water. The project focuses on gait parameter optimization using Bayesian optimization techniques.',
          status: 'ongoing',
          lead: 'Dr. Atul Thakur',
          startDate: '2023-01-15',
          category: 'Bio-inspired Robotics',
          tags: ['Bio-inspired', 'Robotics', 'Machine Learning', 'Control Systems'],
          funding: 'SERB, Govt. of India',
          collaborators: ['IIT Bombay', 'University of Maryland']
        },
        {
          id: '2',
          title: 'Magnetic Microrobot for Cell Manipulation',
          description: 'Development of magnetic microrobots for precise manipulation of biological cells. The project includes mechanophenotyping of live zebrafish embryos using minimally invasive techniques.',
          status: 'ongoing',
          lead: 'Dr. Atul Thakur',
          startDate: '2022-08-01',
          category: 'Microrobotics',
          tags: ['Microrobotics', 'Bio-medical', 'Automation', 'Control Systems'],
          funding: 'DST, Govt. of India'
        },
        {
          id: '3',
          title: 'Lizard-inspired Wall Climbing Robot',
          description: 'Design and development of a pressure-sensitive adhesion-based wall climbing robot inspired by lizard locomotion. The project resulted in successful prototype development.',
          status: 'completed',
          lead: 'Dr. Atul Thakur',
          startDate: '2019-03-01',
          endDate: '2022-02-28',
          category: 'Bio-inspired Robotics',
          tags: ['Bio-inspired', 'Robotics', 'Adhesion', 'Climbing'],
          funding: 'IMPRINT, MHRD'
        },
        {
          id: '4',
          title: 'Hyperspectral Imaging for Plastic Waste Classification',
          description: 'Application of hyperspectral imaging and artificial neural networks for automated classification of post-consumer thermoplastics for recycling applications.',
          status: 'completed',
          lead: 'Dr. Atul Thakur',
          startDate: '2021-06-01',
          endDate: '2023-05-31',
          category: 'Machine Learning',
          tags: ['Machine Learning', 'Computer Vision', 'Environmental', 'AI'],
          funding: 'Industry Collaboration'
        }
      ];
      setProjects(sampleProjects);
      localStorage.setItem('brainlab-projects', JSON.stringify(sampleProjects));
    }
  }, []);

  const saveProjects = (updatedProjects: Project[]) => {
    setProjects(updatedProjects);
    localStorage.setItem('brainlab-projects', JSON.stringify(updatedProjects));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagInput.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    const collaborators = collaboratorInput.split(',').map(collab => collab.trim()).filter(collab => collab.length > 0);
    
    if (editingProject) {
      const updatedProjects = projects.map(p => 
        p.id === editingProject.id ? { ...formData, tags, collaborators, id: editingProject.id } : p
      );
      saveProjects(updatedProjects);
      setEditingProject(null);
    } else {
      const newProject: Project = {
        ...formData,
        tags,
        collaborators,
        id: Date.now().toString()
      };
      saveProjects([...projects, newProject]);
    }
    
    resetForm();
    setShowForm(false);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      status: 'ongoing',
      lead: '',
      startDate: '',
      endDate: '',
      category: '',
      tags: [],
      funding: '',
      collaborators: []
    });
    setTagInput('');
    setCollaboratorInput('');
  };

  const handleEdit = (project: Project) => {
    setEditingProject(project);
    setFormData({
      title: project.title,
      description: project.description,
      status: project.status,
      lead: project.lead,
      startDate: project.startDate,
      endDate: project.endDate || '',
      category: project.category,
      tags: project.tags || [],
      funding: project.funding || '',
      collaborators: project.collaborators || []
    });
    setTagInput((project.tags || []).join(', '));
    setCollaboratorInput((project.collaborators || []).join(', '));
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this project?')) {
      const updatedProjects = projects.filter(p => p.id !== id);
      saveProjects(updatedProjects);
    }
  };

  const addPredefinedTag = (tag: string) => {
    const currentTags = tagInput.split(',').map(t => t.trim()).filter(t => t.length > 0);
    if (!currentTags.includes(tag)) {
      setTagInput(currentTags.length > 0 ? `${tagInput}, ${tag}` : tag);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  // Get all unique tags from projects
  const allTags = [...new Set(projects.flatMap(p => p.tags || []))];

  const filteredProjects = projects.filter(project => {
    const statusMatch = selectedStatus === 'all' || project.status === selectedStatus;
    const tagMatch = selectedTag === 'all' || (project.tags || []).includes(selectedTag);
    return statusMatch && tagMatch;
  });

  const ongoingProjects = filteredProjects.filter(p => p.status === 'ongoing');
  const completedProjects = filteredProjects.filter(p => p.status === 'completed');

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Research Projects</h1>
            <p className="text-gray-600 mt-2">Explore our ongoing and completed research initiatives</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => {
                setShowForm(true);
                setEditingProject(null);
                resetForm();
              }}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Plus className="w-5 h-5" />
              <span>Add Project</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Status:</span>
            </div>
            {['all', 'ongoing', 'completed'].map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedStatus === status
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                {status !== 'all' && (
                  <span className="ml-2 px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                    {projects.filter(p => p.status === status).length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center space-x-2">
                <Tag className="w-4 h-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Tags:</span>
              </div>
              <button
                onClick={() => setSelectedTag('all')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedTag === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    selectedTag === tag
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Project Form */}
        {showForm && isAuthenticated && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">
                    {editingProject ? 'Edit Project' : 'Add New Project'}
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
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Title
                      </label>
                      <input
                        type="text"
                        value={formData.title}
                        onChange={(e) => setFormData({...formData, title: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div className="md:col-span-2">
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

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Project Lead
                      </label>
                      <input
                        type="text"
                        value={formData.lead}
                        onChange={(e) => setFormData({...formData, lead: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Category
                      </label>
                      <input
                        type="text"
                        value={formData.category}
                        onChange={(e) => setFormData({...formData, category: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., Machine Learning, Bio-inspired Robotics"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Status
                      </label>
                      <select
                        value={formData.status}
                        onChange={(e) => setFormData({...formData, status: e.target.value as Project['status']})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="ongoing">Ongoing</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Funding Agency (Optional)
                      </label>
                      <input
                        type="text"
                        value={formData.funding}
                        onChange={(e) => setFormData({...formData, funding: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="e.g., SERB, DST, Industry"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Date
                      </label>
                      <input
                        type="date"
                        value={formData.startDate}
                        onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Date (Optional)
                      </label>
                      <input
                        type="date"
                        value={formData.endDate}
                        onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Tags
                      </label>
                      <input
                        type="text"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter tags separated by commas"
                      />
                      <div className="mt-2 flex flex-wrap gap-2">
                        {predefinedTags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => addPredefinedTag(tag)}
                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors"
                          >
                            + {tag}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Collaborators (Optional)
                      </label>
                      <input
                        type="text"
                        value={collaboratorInput}
                        onChange={(e) => setCollaboratorInput(e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter collaborating institutions separated by commas"
                      />
                    </div>
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                    >
                      <Save className="w-5 h-5" />
                      <span>{editingProject ? 'Update Project' : 'Create Project'}</span>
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

        {/* Projects Display */}
        <div className="space-y-12">
          {/* Ongoing Projects */}
          {ongoingProjects.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <div className="w-4 h-4 bg-green-500 rounded-full"></div>
                <span>Ongoing Projects ({ongoingProjects.length})</span>
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {ongoingProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isAuthenticated={isAuthenticated}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Completed Projects */}
          {completedProjects.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                <span>Completed Projects ({completedProjects.length})</span>
              </h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {completedProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    isAuthenticated={isAuthenticated}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <FolderOpen className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No projects found</h3>
            <p className="text-gray-500 mb-6">
              {selectedStatus !== 'all' || selectedTag !== 'all'
                ? 'Try adjusting your filters or create new projects'
                : 'Get started by creating your first project'
              }
            </p>
            {isAuthenticated && selectedStatus === 'all' && selectedTag === 'all' && (
              <button
                onClick={() => setShowForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Add First Project
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Project Card Component
const ProjectCard: React.FC<{
  project: Project;
  isAuthenticated: boolean;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}> = ({ project, isAuthenticated, onEdit, onDelete }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{project.title}</h3>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </span>
          </div>
          {isAuthenticated && (
            <div className="flex space-x-2 ml-4">
              <button
                onClick={() => onEdit(project)}
                className="text-blue-600 hover:text-blue-800 p-1"
              >
                <Edit2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onDelete(project.id)}
                className="text-red-600 hover:text-red-800 p-1"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>

        <div className="space-y-3">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <User className="w-4 h-4" />
            <span>{project.lead}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>
              {new Date(project.startDate).toLocaleDateString()}
              {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString()}`}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Tag className="w-4 h-4" />
            <span>{project.category}</span>
          </div>
          {project.funding && (
            <div className="text-sm text-gray-600">
              <strong>Funding:</strong> {project.funding}
            </div>
          )}
          {project.collaborators && project.collaborators.length > 0 && (
            <div className="text-sm text-gray-600">
              <strong>Collaborators:</strong> {project.collaborators.join(', ')}
            </div>
          )}
          <div className="flex flex-wrap gap-1 mt-3">
            {(project.tags || []).map((tag, index) => (
              <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;