import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Home, DollarSign, ArrowRight, Star } from 'lucide-react';

const HomePage: React.FC = () => {
  const stats = [
    { icon: Heart, number: '500+', label: 'Animals Rescued' },
    { icon: Users, number: '300+', label: 'Happy Adoptions' },
    { icon: Home, number: '50+', label: 'Foster Families' },
    { icon: DollarSign, number: '$25K+', label: 'Funds Raised' },
  ];

  const featuredPets = [
    {
      id: 1,
      name: 'Buddy',
      type: 'Dog',
      age: '2 years',
      image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
      description: 'Friendly golden retriever looking for his forever home'
    },
    {
      id: 2,
      name: 'Luna',
      type: 'Cat',
      age: '1 year',
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
      description: 'Playful tabby cat who loves cuddles'
    },
    {
      id: 3,
      name: 'Max',
      type: 'Dog',
      age: '3 years',
      image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop',
      description: 'Gentle lab mix perfect for families'
    },
    {
      id: 4,
      name: 'Whiskers',
      type: 'Cat',
      age: '4 years',
      image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop',
      description: 'Calm and gentle Persian mix who loves to be pampered'
    },
    {
      id: 5,
      name: 'Bella',
      type: 'Dog',
      age: '1 year',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400&h=300&fit=crop',
      description: 'Sweet and curious Beagle mix who loves to explore'
    },
    {
      id: 6,
      name: 'Shadow',
      type: 'Cat',
      age: '2 years',
      image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=300&fit=crop',
      description: 'Playful and independent cat who loves to climb'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="absolute inset-0 bg-black opacity-20"></div>
        
        {/* Background Images */}
        <div className="absolute inset-0 grid grid-cols-2 gap-0">
          <div 
            className="bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1552053831-71594a27632d?w=800&h=600&fit=crop)'
            }}
          ></div>
          <div 
            className="bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800&h=600&fit=crop)'
            }}
          ></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-display font-bold text-5xl md:text-7xl mb-6 leading-tight">
            Saving Lives, One Pet at a Time
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100 max-w-2xl mx-auto">
            Join us in our mission to rescue, rehabilitate, and find loving homes for dogs and cats in need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/donate" className="btn-warm text-lg px-8 py-4">
              Donate Now
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </Link>
            <Link to="/pets" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl text-lg">
              Meet Our Pets
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                  <stat.icon className="h-8 w-8 text-primary-600" />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Pets Aid Rescue, we believe every animal deserves love, care, and a second chance. 
              We work tirelessly to rescue abandoned, abused, and neglected pets, providing them with 
              medical care, rehabilitation, and finding them loving forever homes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mb-6">
                <Heart className="h-8 w-8 text-secondary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-4">Rescue</h3>
              <p className="text-gray-600">
                We rescue animals from shelters, streets, and dangerous situations, 
                giving them immediate medical attention and care.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-4">Rehabilitate</h3>
              <p className="text-gray-600">
                Our experienced team provides medical care, training, and emotional 
                support to help each animal heal and thrive.
              </p>
            </div>

            <div className="card p-8 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-warm-100 rounded-full mb-6">
                <Home className="h-8 w-8 text-warm-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-4">Rehome</h3>
              <p className="text-gray-600">
                We carefully match each animal with the perfect family, ensuring 
                a lifetime of love and happiness for both pet and owner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Featured Pets
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Meet some of our amazing animals looking for their forever homes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {featuredPets.map((pet) => (
              <div key={pet.id} className="card">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={pet.image}
                    alt={pet.name}
                    className="w-full h-64 object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-display font-semibold text-xl">{pet.name}</h3>
                    <span className="text-sm text-gray-500">{pet.age}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{pet.description}</p>
                  <Link
                    to="/pets"
                    className="btn-primary w-full text-center block"
                  >
                    Learn More
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/pets" className="btn-secondary text-lg px-8 py-4">
              View All Adoptable Pets
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Our Rescue Work in Action
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See the incredible transformations and happy moments that happen every day at our rescue center. 
              These photos tell the story of hope, healing, and new beginnings.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {[
              'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1513245543132-31f507417b26?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=300&fit=crop',
              'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=300&fit=crop'
            ].map((image, index) => (
              <div key={index} className="aspect-square overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                <img
                  src={image}
                  alt={`Rescue work ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          <div className="text-center">
            <p className="text-lg text-gray-600 mb-6">
              Every photo represents a life saved, a family made whole, and a second chance at happiness.
            </p>
            <Link to="/blog" className="btn-primary text-lg px-8 py-4">
              Read Our Rescue Stories
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-gray-900 mb-6">
              Happy Families
            </h2>
            <p className="text-xl text-gray-600">
              Hear from families who have adopted from us
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah & Mike Johnson",
                pet: "Charlie",
                quote: "Adopting from Pets Aid Rescue was the best decision we ever made. Our dog Charlie has brought so much joy to our family. The staff was incredibly helpful throughout the entire process.",
                image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop"
              },
              {
                name: "Emily Rodriguez",
                pet: "Luna",
                quote: "We adopted Luna six months ago and she's been the perfect addition to our family. The rescue team made sure we were the right match and provided ongoing support.",
                image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
              },
              {
                name: "David & Lisa Chen",
                pet: "Max",
                quote: "Max has transformed our lives in ways we never imagined. The adoption process was thorough and professional, and we felt confident we were making the right choice.",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
              }
            ].map((testimonial, i) => (
              <div key={i} className="card p-6">
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">Adopted {testimonial.pet}</div>
                  </div>
                </div>
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-5 w-5 text-warm-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 italic">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Your support helps us save more lives and create more happy endings. 
            Every donation, no matter the size, makes a real difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/donate" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl text-lg">
              Donate Today
            </Link>
            <Link to="/contact" className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 text-lg">
              Get Involved
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
