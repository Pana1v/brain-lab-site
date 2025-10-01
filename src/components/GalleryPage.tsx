import React, { useState, useEffect } from 'react';
import { Upload, X, Image as ImageIcon, Calendar, Tag, Eye, Filter } from 'lucide-react';

interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  uploadDate: string;
  tags: string[];
  caption?: string;
}

const GalleryPage: React.FC<{ isAuthenticated: boolean }> = ({ isAuthenticated }) => {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    url: '',
    caption: '',
    tags: [] as string[]
  });
  const [filter, setFilter] = useState('all');
  const [tagFilter, setTagFilter] = useState('all');
  const [tagInput, setTagInput] = useState('');

  const predefinedTags = [
    'Lab Equipment', 'Team Events', 'Research', 'Conferences', 'Workshops',
    'Robots', 'Experiments', 'Meetings', 'Awards', 'Collaborations',
    'Students', 'Faculty', 'Visitors', 'Demonstrations'
  ];

  useEffect(() => {
    const savedPhotos = localStorage.getItem('brainlab-photos');
    if (savedPhotos) {
      setPhotos(JSON.parse(savedPhotos));
    } else {
      // Initialize with sample photos
      const samplePhotos: Photo[] = [
        {
          id: '1',
          url: 'https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=800',
          title: 'Bio-inspired Robot Testing',
          description: 'Testing phase of our alligator-inspired amphibious robot in the lab environment.',
          category: 'Research',
          uploadDate: '2024-01-15',
          tags: ['Robots', 'Research', 'Bio-inspired'],
          caption: 'Successful locomotion testing of amphibious robot prototype'
        },
        {
          id: '2',
          url: 'https://images.pexels.com/photos/8566473/pexels-photo-8566473.jpeg?auto=compress&cs=tinysrgb&w=800',
          title: 'Team Meeting',
          description: 'Weekly research discussion with PhD students and faculty members.',
          category: 'Team Events',
          uploadDate: '2024-01-10',
          tags: ['Team Events', 'Meetings', 'Students'],
          caption: 'Collaborative research planning session'
        },
        {
          id: '3',
          url: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800',
          title: 'Microrobotics Lab Setup',
          description: 'Advanced microrobotics laboratory with precision manipulation equipment.',
          category: 'Lab Equipment',
          uploadDate: '2024-01-05',
          tags: ['Lab Equipment', 'Microrobotics', 'Research'],
          caption: 'State-of-the-art micromanipulation facility'
        }
      ];
      setPhotos(samplePhotos);
      localStorage.setItem('brainlab-photos', JSON.stringify(samplePhotos));
    }
  }, []);

  const savePhotos = (updatedPhotos: Photo[]) => {
    setPhotos(updatedPhotos);
    localStorage.setItem('brainlab-photos', JSON.stringify(updatedPhotos));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tags = tagInput.split(',').map(tag => tag.trim()).filter(tag => tag.length > 0);
    
    const newPhoto: Photo = {
      ...formData,
      tags,
      id: Date.now().toString(),
      uploadDate: new Date().toISOString().split('T')[0]
    };
    savePhotos([...photos, newPhoto]);
    setFormData({
      title: '',
      description: '',
      category: '',
      url: '',
      caption: '',
      tags: []
    });
    setTagInput('');
    setShowUploadForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this photo?')) {
      const updatedPhotos = photos.filter(p => p.id !== id);
      savePhotos(updatedPhotos);
    }
  };

  const addPredefinedTag = (tag: string) => {
    const currentTags = tagInput.split(',').map(t => t.trim()).filter(t => t.length > 0);
    if (!currentTags.includes(tag)) {
      setTagInput(currentTags.length > 0 ? `${tagInput}, ${tag}` : tag);
    }
  };

  const categories = [...new Set(photos.map(p => p.category))];
  const allTags = [...new Set(photos.flatMap(p => p.tags))];
  
  const filteredPhotos = photos.filter(photo => {
    const categoryMatch = filter === 'all' || photo.category === filter;
    const tagMatch = tagFilter === 'all' || photo.tags.includes(tagFilter);
    return categoryMatch && tagMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Photo Gallery</h1>
            <p className="text-gray-600 mt-2">Explore our research activities and lab moments</p>
          </div>
          {isAuthenticated && (
            <button
              onClick={() => setShowUploadForm(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center space-x-2"
            >
              <Upload className="w-5 h-5" />
              <span>Upload Photo</span>
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Category:</span>
            </div>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              All Photos ({photos.length})
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  filter === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category} ({photos.filter(p => p.category === category).length})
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
                onClick={() => setTagFilter('all')}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  tagFilter === 'all'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setTagFilter(tag)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                    tagFilter === tag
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

        {/* Upload Form Modal */}
        {showUploadForm && isAuthenticated && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Upload Photo</h2>
                  <button
                    onClick={() => setShowUploadForm(false)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Photo URL
                    </label>
                    <input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({...formData, url: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="https://example.com/photo.jpg"
                      required
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Use a URL from image hosting services like Pexels, Unsplash, or your own server
                    </p>
                  </div>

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
                      Caption
                    </label>
                    <input
                      type="text"
                      value={formData.caption}
                      onChange={(e) => setFormData({...formData, caption: e.target.value})}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Brief caption for the photo"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      rows={3}
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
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
                      placeholder="e.g., Lab Equipment, Team Events, Research"
                      required
                    />
                  </div>

                  <div>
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

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Upload Photo
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowUploadForm(false)}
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

        {/* Photo Modal */}
        {selectedPhoto && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedPhoto.title}</h2>
                  <button
                    onClick={() => setSelectedPhoto(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <img
                  src={selectedPhoto.url}
                  alt={selectedPhoto.title}
                  className="w-full h-96 object-cover rounded-lg mb-4"
                />
                <div className="space-y-3">
                  {selectedPhoto.caption && (
                    <p className="text-lg font-medium text-gray-800">{selectedPhoto.caption}</p>
                  )}
                  <p className="text-gray-700">{selectedPhoto.description}</p>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Tag className="w-4 h-4" />
                      <span>{selectedPhoto.category}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>{new Date(selectedPhoto.uploadDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedPhoto.tags.map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Photos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPhotos.map((photo) => (
            <div key={photo.id} className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="relative">
                <img
                  src={photo.url}
                  alt={photo.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex space-x-2">
                    <button
                      onClick={() => setSelectedPhoto(photo)}
                      className="bg-white text-gray-800 p-2 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <Eye className="w-5 h-5" />
                    </button>
                    {isAuthenticated && (
                      <button
                        onClick={() => handleDelete(photo.id)}
                        className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{photo.title}</h3>
                {photo.caption && (
                  <p className="text-sm text-gray-700 mb-2 line-clamp-1 italic">{photo.caption}</p>
                )}
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{photo.description}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {photo.tags.slice(0, 3).map((tag, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                      #{tag}
                    </span>
                  ))}
                  {photo.tags.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                      +{photo.tags.length - 3}
                    </span>
                  )}
                </div>
                <div className="flex justify-between items-center text-xs text-gray-500">
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{photo.category}</span>
                  <span>{new Date(photo.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <ImageIcon className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              {filter === 'all' && tagFilter === 'all' ? 'No photos yet' : 'No photos match your filters'}
            </h3>
            <p className="text-gray-500 mb-6">
              {filter === 'all' && tagFilter === 'all'
                ? 'Start building your gallery by uploading your first photo'
                : 'Try adjusting your filters or upload new photos'
              }
            </p>
            {isAuthenticated && filter === 'all' && tagFilter === 'all' && (
              <button
                onClick={() => setShowUploadForm(true)}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Upload First Photo
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryPage;