import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, Heart, FileText, Users, DollarSign } from 'lucide-react';

interface Pet {
  id: number;
  name: string;
  type: 'Dog' | 'Cat';
  breed: string;
  age: string;
  gender: 'Male' | 'Female';
  size: 'Small' | 'Medium' | 'Large';
  color: string;
  description: string;
  image: string;
  isGoodWithKids: boolean;
  isGoodWithDogs: boolean;
  isGoodWithCats: boolean;
  isHouseTrained: boolean;
  specialNeeds: string[];
  adoptionFee: number;
}

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  image: string;
  featured: boolean;
}

const AdminPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'pets' | 'blog' | 'donations' | 'settings'>('pets');
  const [isAddingPet, setIsAddingPet] = useState(false);
  const [isAddingPost, setIsAddingPost] = useState(false);
  // const [editingPet, setEditingPet] = useState<Pet | null>(null);
  // const [editingPost, setEditingPost] = useState<BlogPost | null>(null);

  // Sample data - in a real app, this would come from an API
  const [pets, setPets] = useState<Pet[]>([
    {
      id: 1,
      name: 'Buddy',
      type: 'Dog',
      breed: 'Golden Retriever Mix',
      age: '2 years',
      gender: 'Male',
      size: 'Large',
      color: 'Golden',
      description: 'Friendly golden retriever looking for his forever home',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: true,
      isGoodWithCats: false,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 150
    }
  ]);

  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([
    {
      id: 1,
      title: 'Buddy\'s Journey: From Street Dog to Family Hero',
      excerpt: 'Read the heartwarming story of how Buddy found his forever home.',
      content: 'Full story content here...',
      author: 'Sarah Johnson',
      date: '2024-01-15',
      category: 'Rescue Stories',
      tags: ['rescue', 'success story'],
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=400&fit=crop',
      featured: true
    }
  ]);

  const [newPet, setNewPet] = useState<Partial<Pet>>({
    name: '',
    type: 'Dog',
    breed: '',
    age: '',
    gender: 'Male',
    size: 'Medium',
    color: '',
    description: '',
    image: '',
    isGoodWithKids: false,
    isGoodWithDogs: false,
    isGoodWithCats: false,
    isHouseTrained: false,
    specialNeeds: [],
    adoptionFee: 0
  });

  const [newPost, setNewPost] = useState<Partial<BlogPost>>({
    title: '',
    excerpt: '',
    content: '',
    author: '',
    category: 'Rescue Stories',
    tags: [],
    image: '',
    featured: false
  });

  const handleAddPet = () => {
    if (newPet.name && newPet.breed) {
      const pet: Pet = {
        id: Date.now(),
        ...newPet,
        specialNeeds: newPet.specialNeeds || [],
        adoptionFee: newPet.adoptionFee || 0
      } as Pet;
      setPets([...pets, pet]);
      setNewPet({
        name: '',
        type: 'Dog',
        breed: '',
        age: '',
        gender: 'Male',
        size: 'Medium',
        color: '',
        description: '',
        image: '',
        isGoodWithKids: false,
        isGoodWithDogs: false,
        isGoodWithCats: false,
        isHouseTrained: false,
        specialNeeds: [],
        adoptionFee: 0
      });
      setIsAddingPet(false);
    }
  };

  const handleAddPost = () => {
    if (newPost.title && newPost.content) {
      const post: BlogPost = {
        id: Date.now(),
        ...newPost,
        date: new Date().toISOString().split('T')[0],
        tags: newPost.tags || []
      } as BlogPost;
      setBlogPosts([...blogPosts, post]);
      setNewPost({
        title: '',
        excerpt: '',
        content: '',
        author: '',
        category: 'Rescue Stories',
        tags: [],
        image: '',
        featured: false
      });
      setIsAddingPost(false);
    }
  };

  const handleDeletePet = (id: number) => {
    setPets(pets.filter(pet => pet.id !== id));
  };

  const handleDeletePost = (id: number) => {
    setBlogPosts(blogPosts.filter(post => post.id !== id));
  };

  const tabs = [
    { id: 'pets', label: 'Pets', icon: Heart },
    { id: 'blog', label: 'Blog', icon: FileText },
    { id: 'donations', label: 'Donations', icon: DollarSign },
    { id: 'settings', label: 'Settings', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="font-display font-bold text-3xl text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your rescue center content and operations</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Pets Management */}
        {activeTab === 'pets' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl text-gray-900">Manage Pets</h2>
              <button
                onClick={() => setIsAddingPet(true)}
                className="btn-primary"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add New Pet
              </button>
            </div>

            {/* Add Pet Form */}
            {isAddingPet && (
              <div className="card p-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">Add New Pet</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                    <input
                      type="text"
                      value={newPet.name}
                      onChange={(e) => setNewPet({...newPet, name: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
                    <select
                      value={newPet.type}
                      onChange={(e) => setNewPet({...newPet, type: e.target.value as 'Dog' | 'Cat'})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="Dog">Dog</option>
                      <option value="Cat">Cat</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Breed</label>
                    <input
                      type="text"
                      value={newPet.breed}
                      onChange={(e) => setNewPet({...newPet, breed: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <input
                      type="text"
                      value={newPet.age}
                      onChange={(e) => setNewPet({...newPet, age: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <select
                      value={newPet.gender}
                      onChange={(e) => setNewPet({...newPet, gender: e.target.value as 'Male' | 'Female'})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Size</label>
                    <select
                      value={newPet.size}
                      onChange={(e) => setNewPet({...newPet, size: e.target.value as 'Small' | 'Medium' | 'Large'})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="Small">Small</option>
                      <option value="Medium">Medium</option>
                      <option value="Large">Large</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Color</label>
                    <input
                      type="text"
                      value={newPet.color}
                      onChange={(e) => setNewPet({...newPet, color: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Adoption Fee</label>
                    <input
                      type="number"
                      value={newPet.adoptionFee}
                      onChange={(e) => setNewPet({...newPet, adoptionFee: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      value={newPet.description}
                      onChange={(e) => setNewPet({...newPet, description: e.target.value})}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                    <input
                      type="url"
                      value={newPet.image}
                      onChange={(e) => setNewPet({...newPet, image: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setIsAddingPet(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddPet}
                    className="btn-primary"
                  >
                    <Save className="h-5 w-5 mr-2" />
                    Save Pet
                  </button>
                </div>
              </div>
            )}

            {/* Pets List */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pets.map((pet) => (
                <div key={pet.id} className="card">
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-lg mb-2">{pet.name}</h3>
                    <p className="text-gray-600 text-sm mb-3">{pet.breed} • {pet.age}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-primary-600 font-semibold">${pet.adoptionFee}</span>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => {/* TODO: Implement edit functionality */}}
                          className="p-2 text-gray-600 hover:text-primary-600"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeletePet(pet.id)}
                          className="p-2 text-gray-600 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Blog Management */}
        {activeTab === 'blog' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display font-bold text-2xl text-gray-900">Manage Blog Posts</h2>
              <button
                onClick={() => setIsAddingPost(true)}
                className="btn-primary"
              >
                <Plus className="h-5 w-5 mr-2" />
                Add New Post
              </button>
            </div>

            {/* Add Post Form */}
            {isAddingPost && (
              <div className="card p-6 mb-6">
                <h3 className="font-semibold text-lg mb-4">Add New Blog Post</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                    <input
                      type="text"
                      value={newPost.title}
                      onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt</label>
                    <textarea
                      value={newPost.excerpt}
                      onChange={(e) => setNewPost({...newPost, excerpt: e.target.value})}
                      rows={2}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
                    <textarea
                      value={newPost.content}
                      onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
                      <input
                        type="text"
                        value={newPost.author}
                        onChange={(e) => setNewPost({...newPost, author: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                      <select
                        value={newPost.category}
                        onChange={(e) => setNewPost({...newPost, category: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      >
                        <option value="Rescue Stories">Rescue Stories</option>
                        <option value="Adoption Updates">Adoption Updates</option>
                        <option value="Volunteer Spotlight">Volunteer Spotlight</option>
                        <option value="News & Events">News & Events</option>
                        <option value="Pet Care Tips">Pet Care Tips</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                    <input
                      type="url"
                      value={newPost.image}
                      onChange={(e) => setNewPost({...newPost, image: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={newPost.featured}
                      onChange={(e) => setNewPost({...newPost, featured: e.target.checked})}
                      className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                    />
                    <label htmlFor="featured" className="ml-2 block text-sm text-gray-700">
                      Featured Post
                    </label>
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button
                    onClick={() => setIsAddingPost(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAddPost}
                    className="btn-primary"
                  >
                    <Save className="h-5 w-5 mr-2" />
                    Save Post
                  </button>
                </div>
              </div>
            )}

            {/* Blog Posts List */}
            <div className="space-y-4">
              {blogPosts.map((post) => (
                <div key={post.id} className="card p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
                      <p className="text-gray-600 text-sm mb-2">{post.excerpt}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span>{post.author}</span>
                        <span>{post.date}</span>
                        <span className="bg-gray-100 px-2 py-1 rounded">{post.category}</span>
                        {post.featured && (
                          <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded">Featured</span>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => {/* TODO: Implement edit functionality */}}
                        className="p-2 text-gray-600 hover:text-primary-600"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDeletePost(post.id)}
                        className="p-2 text-gray-600 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Donations Management */}
        {activeTab === 'donations' && (
          <div>
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Donation Management</h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="card p-6 text-center">
                <DollarSign className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">$25,430</div>
                <div className="text-gray-600">Total Raised This Month</div>
              </div>
              <div className="card p-6 text-center">
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">156</div>
                <div className="text-gray-600">Donors This Month</div>
              </div>
              <div className="card p-6 text-center">
                <Heart className="h-12 w-12 text-red-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">$163</div>
                <div className="text-gray-600">Average Donation</div>
              </div>
            </div>
            
            <div className="card p-6">
              <h3 className="font-semibold text-lg mb-4">Recent Donations</h3>
              <div className="space-y-3">
                {[
                  { name: 'Anonymous', amount: 100, date: '2024-01-15', method: 'PayPal' },
                  { name: 'Sarah M.', amount: 50, date: '2024-01-14', method: 'Paystack' },
                  { name: 'Mike & Lisa', amount: 250, date: '2024-01-13', method: 'GoFundMe' },
                ].map((donation, index) => (
                  <div key={index} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
                    <div>
                      <div className="font-medium">{donation.name}</div>
                      <div className="text-sm text-gray-500">{donation.date} • {donation.method}</div>
                    </div>
                    <div className="font-semibold text-green-600">${donation.amount}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Settings */}
        {activeTab === 'settings' && (
          <div>
            <h2 className="font-display font-bold text-2xl text-gray-900 mb-6">Settings</h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="card p-6">
                <h3 className="font-semibold text-lg mb-4">Payment Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">PayPal Email</label>
                    <input
                      type="email"
                      placeholder="your-paypal@email.com"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Paystack Public Key</label>
                    <input
                      type="text"
                      placeholder="pk_test_..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CashApp Handle</label>
                    <input
                      type="text"
                      placeholder="$YourHandle"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="(555) 123-PETS"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="info@petsaidrescue.org"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <textarea
                      rows={3}
                      placeholder="123 Rescue Lane, Pet City, PC 12345"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPage;
