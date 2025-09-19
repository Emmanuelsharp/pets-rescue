import React, { useState } from 'react';
import { Heart, Phone, Mail, MapPin, Search } from 'lucide-react';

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

const PetsPage: React.FC = () => {
  const [filterType, setFilterType] = useState<'All' | 'Dog' | 'Cat'>('All');
  const [filterSize, setFilterSize] = useState<'All' | 'Small' | 'Medium' | 'Large'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const pets: Pet[] = [
    {
      id: 1,
      name: 'Buddy',
      type: 'Dog',
      breed: 'Golden Retriever Mix',
      age: '2 years',
      gender: 'Male',
      size: 'Large',
      color: 'Golden',
      description: 'Buddy is a gentle giant who loves everyone he meets. He\'s great with kids and other dogs, and he\'s already house trained. He loves playing fetch and going for long walks. This sweet boy was rescued from a hoarding situation and has made incredible progress in our care.',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: true,
      isGoodWithCats: false,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 150
    },
    {
      id: 2,
      name: 'Luna',
      type: 'Cat',
      breed: 'Domestic Shorthair',
      age: '1 year',
      gender: 'Female',
      size: 'Medium',
      color: 'Tabby',
      description: 'Luna is a playful and affectionate cat who loves to cuddle. She\'s great with kids and gets along well with other cats. She\'s litter box trained and loves interactive toys. Luna was found as a stray kitten and has blossomed into a confident, loving companion.',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: false,
      isGoodWithCats: true,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 100
    },
    {
      id: 3,
      name: 'Max',
      type: 'Dog',
      breed: 'Labrador Mix',
      age: '3 years',
      gender: 'Male',
      size: 'Large',
      color: 'Black',
      description: 'Max is a loyal and energetic dog who loves to play. He\'s great with kids and other dogs, and he\'s house trained. He would do best in an active family who can give him plenty of exercise. Max was surrendered by his previous family due to a move and is ready for his forever home.',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: true,
      isGoodWithCats: false,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 150
    },
    {
      id: 4,
      name: 'Whiskers',
      type: 'Cat',
      breed: 'Persian Mix',
      age: '4 years',
      gender: 'Male',
      size: 'Medium',
      color: 'White',
      description: 'Whiskers is a calm and gentle cat who loves to be pampered. He\'s great with kids and other cats, and he\'s litter box trained. He would be perfect for a quiet home. This regal gentleman was rescued from a shelter and is looking for a peaceful retirement home.',
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: false,
      isGoodWithCats: true,
      isHouseTrained: true,
      specialNeeds: ['Requires regular grooming'],
      adoptionFee: 120
    },
    {
      id: 5,
      name: 'Bella',
      type: 'Dog',
      breed: 'Beagle Mix',
      age: '1 year',
      gender: 'Female',
      size: 'Medium',
      color: 'Brown and White',
      description: 'Bella is a sweet and curious dog who loves to explore. She\'s great with kids and other dogs, and she\'s house trained. She would do well in a home with a yard. Bella was found wandering the streets and has been in foster care, where she\'s learned basic commands and house manners.',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: true,
      isGoodWithCats: false,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 125
    },
    {
      id: 6,
      name: 'Shadow',
      type: 'Cat',
      breed: 'Domestic Longhair',
      age: '2 years',
      gender: 'Male',
      size: 'Medium',
      color: 'Black',
      description: 'Shadow is a playful and independent cat who loves to climb. He\'s good with kids and other cats, and he\'s litter box trained. He would love a home with cat trees and toys. This sleek panther was rescued from a construction site and has adapted beautifully to indoor life.',
      image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: false,
      isGoodWithCats: true,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 100
    },
    {
      id: 7,
      name: 'Rex',
      type: 'Dog',
      breed: 'German Shepherd Mix',
      age: '4 years',
      gender: 'Male',
      size: 'Large',
      color: 'Black and Tan',
      description: 'Rex is a protective and intelligent dog who would make an excellent family guardian. He\'s house trained and knows basic commands. He prefers to be the only pet in the home and would do best with experienced dog owners.',
      image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: false,
      isGoodWithCats: false,
      isHouseTrained: true,
      specialNeeds: ['Needs experienced owner'],
      adoptionFee: 175
    },
    {
      id: 8,
      name: 'Mittens',
      type: 'Cat',
      breed: 'Maine Coon Mix',
      age: '3 years',
      gender: 'Female',
      size: 'Large',
      color: 'Orange and White',
      description: 'Mittens is a gentle giant with a heart of gold. She\'s great with children and other pets, and loves to be brushed. She\'s looking for a family who can appreciate her calm, loving nature.',
      image: 'https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: true,
      isGoodWithCats: true,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 130
    },
    {
      id: 9,
      name: 'Daisy',
      type: 'Dog',
      breed: 'Poodle Mix',
      age: '2 years',
      gender: 'Female',
      size: 'Medium',
      color: 'Cream',
      description: 'Daisy is a smart and energetic dog who loves to learn new tricks. She\'s great with kids and other dogs, and she\'s house trained. She would excel in a home that can provide mental stimulation and regular exercise.',
      image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&h=400&fit=crop',
      isGoodWithKids: true,
      isGoodWithDogs: true,
      isGoodWithCats: false,
      isHouseTrained: true,
      specialNeeds: [],
      adoptionFee: 140
    }
  ];

  const filteredPets = pets.filter(pet => {
    const matchesType = filterType === 'All' || pet.type === filterType;
    const matchesSize = filterSize === 'All' || pet.size === filterSize;
    const matchesSearch = pet.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pet.breed.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSize && matchesSearch;
  });

  const getCompatibilityIcon = (isGood: boolean) => (
    <span className={`inline-block w-4 h-4 rounded-full ${isGood ? 'bg-green-500' : 'bg-red-500'}`}></span>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
            Adoptable Pets
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Find your perfect companion from our loving animals waiting for their forever homes.
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search by name or breed..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex gap-2">
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value as 'All' | 'Dog' | 'Cat')}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="All">All Types</option>
                  <option value="Dog">Dogs</option>
                  <option value="Cat">Cats</option>
                </select>
                
                <select
                  value={filterSize}
                  onChange={(e) => setFilterSize(e.target.value as 'All' | 'Small' | 'Medium' | 'Large')}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="All">All Sizes</option>
                  <option value="Small">Small</option>
                  <option value="Medium">Medium</option>
                  <option value="Large">Large</option>
                </select>
              </div>
            </div>
            
            <div className="text-gray-600">
              Showing {filteredPets.length} of {pets.length} pets
            </div>
          </div>
        </div>
      </section>

      {/* Pets Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPets.length === 0 ? (
            <div className="text-center py-12">
              <Heart className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">No pets found</h3>
              <p className="text-gray-500">Try adjusting your search criteria or check back later for new arrivals.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPets.map((pet) => (
                <div key={pet.id} className="card hover:shadow-xl transition-shadow duration-300">
                  <div className="relative">
                    <img
                      src={pet.image}
                      alt={pet.name}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full shadow-md">
                      <span className="text-sm font-semibold text-gray-700">${pet.adoptionFee}</span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display font-bold text-2xl text-gray-900">{pet.name}</h3>
                      <span className="text-sm text-gray-500">{pet.age}</span>
                    </div>
                    
                    <div className="text-gray-600 mb-3">
                      <p className="font-medium">{pet.breed}</p>
                      <p className="text-sm">{pet.gender} • {pet.size} • {pet.color}</p>
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">{pet.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span>Good with kids:</span>
                        {getCompatibilityIcon(pet.isGoodWithKids)}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Good with dogs:</span>
                        {getCompatibilityIcon(pet.isGoodWithDogs)}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>Good with cats:</span>
                        {getCompatibilityIcon(pet.isGoodWithCats)}
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span>House trained:</span>
                        {getCompatibilityIcon(pet.isHouseTrained)}
                      </div>
                    </div>
                    
                    {pet.specialNeeds.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-orange-600 mb-1">Special Needs:</p>
                        <ul className="text-sm text-orange-600">
                          {pet.specialNeeds.map((need, index) => (
                            <li key={index}>• {need}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <button
                      onClick={() => setSelectedPet(pet)}
                      className="btn-primary w-full"
                    >
                      Learn More & Adopt
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pet Detail Modal */}
      {selectedPet && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img
                src={selectedPet.image}
                alt={selectedPet.name}
                className="w-full h-96 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedPet(null)}
                className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 rounded-full p-2 transition-all"
              >
                <span className="text-2xl">&times;</span>
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-display font-bold text-3xl text-gray-900">{selectedPet.name}</h2>
                  <p className="text-lg text-gray-600">{selectedPet.breed}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-600">${selectedPet.adoptionFee}</p>
                  <p className="text-sm text-gray-500">Adoption Fee</p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="font-semibold text-lg mb-4">Pet Details</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Age:</span>
                      <span className="font-medium">{selectedPet.age}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Gender:</span>
                      <span className="font-medium">{selectedPet.gender}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Size:</span>
                      <span className="font-medium">{selectedPet.size}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Color:</span>
                      <span className="font-medium">{selectedPet.color}</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg mb-4">Compatibility</h3>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Good with kids:</span>
                      {getCompatibilityIcon(selectedPet.isGoodWithKids)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Good with dogs:</span>
                      {getCompatibilityIcon(selectedPet.isGoodWithDogs)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Good with cats:</span>
                      {getCompatibilityIcon(selectedPet.isGoodWithCats)}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">House trained:</span>
                      {getCompatibilityIcon(selectedPet.isHouseTrained)}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">About {selectedPet.name}</h3>
                <p className="text-gray-600 leading-relaxed">{selectedPet.description}</p>
              </div>
              
              {selectedPet.specialNeeds.length > 0 && (
                <div className="mb-8">
                  <h3 className="font-semibold text-lg mb-4">Special Needs</h3>
                  <ul className="text-orange-600">
                    {selectedPet.specialNeeds.map((need, index) => (
                      <li key={index} className="mb-1">• {need}</li>
                    ))}
                  </ul>
                </div>
              )}
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-primary flex-1">
                  <Phone className="inline h-5 w-5 mr-2" />
                  Call to Adopt
                </button>
                <button className="btn-secondary flex-1">
                  <Mail className="inline h-5 w-5 mr-2" />
                  Email Us
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Adoption Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              Adoption Process
            </h2>
            <p className="text-xl text-gray-600">
              Our simple 4-step process ensures the perfect match for both you and your new pet.
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <span className="text-2xl font-bold text-primary-600">1</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Browse & Apply</h3>
              <p className="text-gray-600">Find your perfect pet and fill out our adoption application.</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mb-4">
                <span className="text-2xl font-bold text-secondary-600">2</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Meet & Greet</h3>
              <p className="text-gray-600">Visit our facility to meet your potential new family member.</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-warm-100 rounded-full mb-4">
                <span className="text-2xl font-bold text-warm-600">3</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Home Visit</h3>
              <p className="text-gray-600">We'll visit your home to ensure it's the perfect environment.</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <span className="text-2xl font-bold text-primary-600">4</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Adoption Day</h3>
              <p className="text-gray-600">Complete the paperwork and welcome your new family member home!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl text-gray-900 mb-6">
            Ready to Adopt?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us today to start your adoption journey. Our team is here to help you find the perfect match.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex items-center justify-center space-x-3">
              <Phone className="h-6 w-6 text-primary-600" />
              <span className="text-gray-700">(555) 123-PETS</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <Mail className="h-6 w-6 text-primary-600" />
              <span className="text-gray-700">adopt@petsaidrescue.org</span>
            </div>
            <div className="flex items-center justify-center space-x-3">
              <MapPin className="h-6 w-6 text-primary-600" />
              <span className="text-gray-700">123 Rescue Lane, Pet City</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PetsPage;
