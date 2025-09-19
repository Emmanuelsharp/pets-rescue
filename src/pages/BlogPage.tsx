import React, { useState } from 'react';
import { Calendar, User, Tag, Heart, ArrowRight, Search } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: 'Rescue Stories' | 'Adoption Updates' | 'Volunteer Spotlight' | 'News & Events' | 'Pet Care Tips';
  tags: string[];
  image: string;
  featured: boolean;
}

const BlogPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  const blogPosts: BlogPost[] = [
    {
      id: 1,
      title: 'Buddy\'s Journey: From Street Dog to Family Hero',
      excerpt: 'Read the heartwarming story of how Buddy, a once-abandoned street dog, found his forever home and became a therapy dog.',
      content: 'Buddy\'s story began on the cold streets of downtown, where he was found shivering and malnourished. Our rescue team immediately took him in, providing medical care and love. After months of rehabilitation, Buddy not only recovered physically but also showed an incredible capacity for empathy. Today, he works as a therapy dog, bringing joy to children in hospitals and elderly residents in nursing homes. His transformation is a testament to the power of love and second chances.',
      author: 'Sarah Johnson',
      date: '2024-01-15',
      category: 'Rescue Stories',
      tags: ['rescue', 'therapy dog', 'success story'],
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=400&fit=crop',
      featured: true
    },
    {
      id: 2,
      title: 'Volunteer Spotlight: Meet Our Amazing Foster Families',
      excerpt: 'Discover the incredible work of our foster families who provide temporary homes and love to animals in need.',
      content: 'Our foster families are the backbone of our rescue operation. They open their homes and hearts to animals who need extra care, socialization, or time to heal. This month, we\'re highlighting the Johnson family, who have fostered over 50 animals in the past two years. Their dedication and love have helped countless animals find their confidence and prepare for their forever homes.',
      author: 'Mike Chen',
      date: '2024-01-12',
      category: 'Volunteer Spotlight',
      tags: ['volunteers', 'foster families', 'community'],
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=400&fit=crop',
      featured: false
    },
    {
      id: 3,
      title: 'Winter Pet Care Tips: Keeping Your Furry Friends Safe',
      excerpt: 'Essential tips for keeping your pets safe and comfortable during the winter months.',
      content: 'Winter can be challenging for our furry friends. Here are some essential tips: 1) Keep pets indoors during extreme cold, 2) Check paws for ice and salt damage, 3) Increase food portions for outdoor pets, 4) Provide warm bedding, 5) Watch for signs of hypothermia. Remember, if it\'s too cold for you, it\'s too cold for your pet!',
      author: 'Dr. Emily Rodriguez',
      date: '2024-01-10',
      category: 'Pet Care Tips',
      tags: ['winter care', 'pet safety', 'health tips'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=400&fit=crop',
      featured: false
    },
    {
      id: 4,
      title: 'Adoption Success: Luna Finds Her Perfect Match',
      excerpt: 'Follow Luna\'s adoption journey as she finds her forever family after months of waiting.',
      content: 'Luna had been with us for six months, longer than most of our cats. She was shy and needed a patient family who could give her time to come out of her shell. When the Martinez family visited, it was love at first sight. They understood Luna\'s needs and were willing to give her the time and space she needed. Three months later, Luna is thriving in her new home, playing with her new siblings and cuddling with her new parents every night.',
      author: 'Emily Rodriguez',
      date: '2024-01-08',
      category: 'Adoption Updates',
      tags: ['adoption', 'success story', 'cats'],
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=400&fit=crop',
      featured: true
    },
    {
      id: 5,
      title: 'Community Fundraiser Raises $10,000 for Medical Care',
      excerpt: 'Our recent community fundraiser exceeded all expectations, raising funds for emergency medical care.',
      content: 'The community came together in an incredible way for our "Paws for a Cause" fundraiser. Local businesses, families, and animal lovers all contributed to help us raise $10,000 for emergency medical care. These funds will help us provide life-saving surgeries, treatments, and medications for animals in critical condition. Thank you to everyone who participated and made this possible!',
      author: 'Sarah Johnson',
      date: '2024-01-05',
      category: 'News & Events',
      tags: ['fundraiser', 'community', 'medical care'],
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&h=400&fit=crop',
      featured: false
    },
    {
      id: 6,
      title: 'Max\'s Recovery: A Story of Hope and Healing',
      excerpt: 'Max\'s incredible recovery from a serious injury shows the power of veterinary care and love.',
      content: 'When Max arrived at our facility with a broken leg and multiple injuries, we weren\'t sure if he would make it. But with the dedication of our veterinary team and the love of our staff, Max not only survived but thrived. After months of physical therapy and rehabilitation, Max is now running and playing like he never had an injury. His story reminds us that every animal deserves a chance at healing and happiness.',
      author: 'Dr. Mike Chen',
      date: '2024-01-03',
      category: 'Rescue Stories',
      tags: ['recovery', 'veterinary care', 'healing'],
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=800&h=400&fit=crop',
      featured: false
    },
    {
      id: 7,
      title: 'The Science of Animal Behavior: Understanding Our Rescue Pets',
      excerpt: 'Learn about the behavioral science behind helping traumatized animals heal and thrive in new environments.',
      content: 'Understanding animal behavior is crucial in rescue work. Many of our animals come from traumatic backgrounds - abuse, neglect, or abandonment. Our behavioral specialists use evidence-based techniques to help these animals overcome their fears and learn to trust again. Through positive reinforcement, environmental enrichment, and patient care, we help each animal reach their full potential.',
      author: 'Dr. Sarah Williams',
      date: '2024-01-01',
      category: 'Pet Care Tips',
      tags: ['behavior', 'science', 'rehabilitation'],
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=400&fit=crop',
      featured: false
    },
    {
      id: 8,
      title: 'Emergency Rescue: Saving 15 Cats from Hoarding Situation',
      excerpt: 'Our team responds to a critical hoarding situation, rescuing 15 cats in desperate need of medical care.',
      content: 'When we received the call about a hoarding situation with 15 cats, our emergency response team immediately sprang into action. The conditions were heartbreaking - overcrowded, unsanitary, and many cats were suffering from malnutrition and untreated medical conditions. Over the next 48 hours, our team worked around the clock to safely remove all animals, provide immediate medical care, and begin the long process of rehabilitation. Today, all 15 cats are healthy and most have found loving homes.',
      author: 'Emergency Response Team',
      date: '2023-12-28',
      category: 'Rescue Stories',
      tags: ['emergency', 'hoarding', 'cats', 'medical care'],
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800&h=400&fit=crop',
      featured: true
    },
    {
      id: 9,
      title: 'Building a Better Future: Our New Medical Wing',
      excerpt: 'Take a tour of our newly expanded medical facility and learn how it will help us save more lives.',
      content: 'We\'re excited to announce the opening of our new medical wing! This state-of-the-art facility includes a surgical suite, recovery rooms, and specialized treatment areas. The expansion allows us to provide more comprehensive medical care and accommodate more animals in need. This wouldn\'t have been possible without the generous support of our community and donors.',
      author: 'Facility Team',
      date: '2023-12-25',
      category: 'News & Events',
      tags: ['facility', 'medical', 'expansion', 'community'],
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=800&h=400&fit=crop',
      featured: false
    }
  ];

  const categories = ['All', 'Rescue Stories', 'Adoption Updates', 'Volunteer Spotlight', 'News & Events', 'Pet Care Tips'];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
            Rescue Stories & Updates
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Stay connected with our latest rescue stories, adoption updates, and heartwarming tales of hope and healing.
          </p>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-3xl text-gray-900 mb-8 text-center">
              Featured Stories
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article key={post.id} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-display font-bold text-xl text-gray-900 mb-3">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {post.category}
                      </span>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filters and Search */}
      <section className="py-8 bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search stories..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="text-gray-600">
              Showing {regularPosts.length} stories
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {regularPosts.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No stories found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or check back later for new stories.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <article key={post.id} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-48 object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{formatDate(post.date)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <User className="h-4 w-4" />
                        <span>{post.author}</span>
                      </div>
                    </div>
                    
                    <h3 className="font-display font-bold text-lg text-gray-900 mb-3 line-clamp-2">
                      {post.title}
                    </h3>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {post.category}
                      </span>
                      <button
                        onClick={() => setSelectedPost(post)}
                        className="text-primary-600 hover:text-primary-700 font-medium flex items-center space-x-1"
                      >
                        <span>Read More</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Blog Post Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-64 md:h-96 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
              >
                <span className="text-2xl">&times;</span>
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-6">
                <div className="flex items-center space-x-1">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(selectedPost.date)}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{selectedPost.author}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Tag className="h-4 w-4" />
                  <span>{selectedPost.category}</span>
                </div>
              </div>
              
              <h1 className="font-display font-bold text-3xl md:text-4xl text-gray-900 mb-6">
                {selectedPost.title}
              </h1>
              
              <div className="prose prose-lg max-w-none mb-8">
                <p className="text-gray-600 leading-relaxed">{selectedPost.content}</p>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedPost.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex-1">
                  <Heart className="inline h-5 w-5 mr-2" />
                  Share This Story
                </button>
                <button className="btn-secondary flex-1">
                  <ArrowRight className="inline h-5 w-5 mr-2" />
                  Read More Stories
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Newsletter Signup */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-4xl text-white mb-6">
            Stay Updated
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Subscribe to our newsletter to receive the latest rescue stories, adoption updates, and ways to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-primary-600"
            />
            <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
