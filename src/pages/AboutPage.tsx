import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Home, Award, Shield, Phone, ArrowRight } from 'lucide-react';

const AboutPage: React.FC = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We treat every animal with love, respect, and dignity, understanding that they deserve a second chance at life.'
    },
    {
      icon: Shield,
      title: 'Safety',
      description: 'We provide a safe, nurturing environment where animals can heal and recover from their past experiences.'
    },
    {
      icon: Users,
      title: 'Community',
      description: 'We believe in building strong relationships with our community, volunteers, and adoptive families.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of care and continuously improve our programs and services.'
    }
  ];

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & Director',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop',
      bio: 'Sarah founded Pets Aid Rescue in 2018 after rescuing her first dog from a local shelter. With over 10 years of experience in animal welfare, she leads our mission with passion and dedication. Sarah holds a Master\'s in Animal Behavior and has been recognized by the Humane Society for her outstanding contributions to animal rescue.'
    },
    {
      name: 'Dr. Mike Chen',
      role: 'Chief Veterinarian',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop',
      bio: 'Dr. Chen provides medical care for all our rescued animals. He specializes in rehabilitation and has helped hundreds of pets recover from injuries and illnesses. With 15 years of veterinary experience and board certification in emergency medicine, Dr. Chen ensures every animal receives the highest quality care.'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Adoption Coordinator',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
      bio: 'Emily ensures every adoption is a perfect match. She works closely with families to find the right pet and provides ongoing support after adoption. With a background in social work and animal behavior, Emily has facilitated over 300 successful adoptions and maintains a 95% success rate.'
    },
    {
      name: 'David Thompson',
      role: 'Volunteer Coordinator',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop',
      bio: 'David manages our amazing team of 50+ volunteers and coordinates community outreach programs. A former corporate executive, David brings organizational excellence to our operations and has helped expand our volunteer program by 200% in the past year.'
    },
    {
      name: 'Dr. Lisa Park',
      role: 'Behavioral Specialist',
      image: 'https://images.unsplash.com/photo-1594824388852-8a0a0a0a0a0a?w=300&h=300&fit=crop',
      bio: 'Dr. Park specializes in animal behavior and rehabilitation. She works with our most challenging cases, helping traumatized animals overcome their fears and learn to trust again. Her innovative techniques have helped 90% of our behavioral cases find successful adoptions.'
    },
    {
      name: 'James Wilson',
      role: 'Facility Manager',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop',
      bio: 'James oversees our facility operations and ensures all animals have clean, safe, and comfortable living spaces. With a background in construction and animal care, James has been instrumental in our recent facility expansion and improvements.'
    }
  ];

  const milestones = [
    { year: '2018', event: 'Pets Aid Rescue founded with first 5 animals' },
    { year: '2019', event: 'Opened our first facility and hired full-time staff' },
    { year: '2020', event: 'Reached 100 successful adoptions milestone' },
    { year: '2021', event: 'Launched community outreach programs' },
    { year: '2022', event: 'Expanded to serve 3 counties' },
    { year: '2023', event: 'Celebrated 500+ animals rescued' },
    { year: '2024', event: 'Opened second location and mobile clinic' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
            About Pets Aid Rescue
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Our story of compassion, dedication, and the unwavering belief that every animal deserves love and a second chance.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 text-lg">
                <p>
                  Pets Aid Rescue was born from a simple yet powerful belief: every animal deserves a chance to live a life filled with love, care, and happiness. Founded in 2018 by Sarah Johnson, our organization began as a small group of dedicated volunteers working out of a modest facility.
                </p>
                <p>
                  What started as a mission to save a few animals from local shelters has grown into a comprehensive rescue organization that has saved over 500 lives and counting. We've expanded our services to include medical care, behavioral rehabilitation, and community education programs.
                </p>
                <p>
                  Today, we operate two facilities and a mobile clinic, serving three counties with a team of passionate professionals and volunteers. Our impact extends beyond just rescuing animals – we're building a community of compassion and creating lasting change in how society views and treats companion animals.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=500&fit=crop"
                alt="Rescue dog"
                className="rounded-lg shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=500&fit=crop"
                alt="Rescue cat"
                className="rounded-lg shadow-lg mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              These core values guide everything we do and shape our approach to animal rescue and care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-6">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="font-display font-semibold text-xl mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600">
              Numbers tell a story, but behind each statistic is a life changed forever.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600 text-lg">Animals Rescued</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-secondary-600 mb-2">300+</div>
              <div className="text-gray-600 text-lg">Successful Adoptions</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-warm-600 mb-2">50+</div>
              <div className="text-gray-600 text-lg">Foster Families</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary-600 mb-2">$25K+</div>
              <div className="text-gray-600 text-lg">Funds Raised</div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="font-display font-semibold text-2xl text-center mb-8">
              Our Journey Through the Years
            </h3>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="flex-shrink-0 w-20 text-center">
                    <span className="inline-block bg-primary-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {milestone.year}
                    </span>
                  </div>
                  <div className="flex-1">
                    <p className="text-gray-700">{milestone.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our dedicated team of professionals and volunteers work tirelessly to ensure every animal receives the care and love they deserve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="font-display font-semibold text-xl mb-2">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Every adoption is a success story. Here are just a few of the incredible transformations 
              and happy endings that make our work so rewarding.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                name: 'Charlie',
                type: 'Dog',
                story: 'Charlie was found emaciated and terrified on the streets. After months of rehabilitation, he became a therapy dog and now visits nursing homes, bringing joy to elderly residents.',
                beforeImage: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=300&h=200&fit=crop',
                afterImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=300&h=200&fit=crop',
                family: 'The Martinez Family',
                timeInCare: '6 months'
              },
              {
                name: 'Mittens',
                type: 'Cat',
                story: 'Mittens was rescued from a hoarding situation with 20 other cats. She was shy and fearful, but with patient care, she became a loving companion for a family with young children.',
                beforeImage: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=300&h=200&fit=crop',
                afterImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=200&fit=crop',
                family: 'The Johnson Family',
                timeInCare: '4 months'
              },
              {
                name: 'Rex',
                type: 'Dog',
                story: 'Rex was surrendered due to behavioral issues. Our behavioral specialist worked with him for months, and he\'s now a well-behaved family dog who loves children and other pets.',
                beforeImage: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=300&h=200&fit=crop',
                afterImage: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=200&fit=crop',
                family: 'The Chen Family',
                timeInCare: '8 months'
              }
            ].map((story, index) => (
              <div key={index} className="card overflow-hidden">
                <div className="grid grid-cols-2 gap-2 p-4">
                  <div className="text-center">
                    <img
                      src={story.beforeImage}
                      alt={`${story.name} before`}
                      className="w-full h-24 object-cover rounded"
                    />
                    <p className="text-xs text-gray-500 mt-1">Before</p>
                  </div>
                  <div className="text-center">
                    <img
                      src={story.afterImage}
                      alt={`${story.name} after`}
                      className="w-full h-24 object-cover rounded"
                    />
                    <p className="text-xs text-gray-500 mt-1">After</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl mb-2">{story.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">{story.story}</p>
                  <div className="text-sm text-gray-500">
                    <p><strong>Adopted by:</strong> {story.family}</p>
                    <p><strong>Time in our care:</strong> {story.timeInCare}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-lg text-gray-600 mb-6">
              These are just a few of the hundreds of success stories we've been part of. 
              Every animal deserves a chance at happiness.
            </p>
            <Link to="/pets" className="btn-primary text-lg px-8 py-4">
              Meet Our Current Animals
              <ArrowRight className="inline ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              How We Work
            </h2>
            <p className="text-xl text-gray-600">
              Our comprehensive approach ensures every animal gets the best possible care and chance for a happy future.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-6">
                <Phone className="h-10 w-10 text-primary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-4">1. Rescue</h3>
              <p className="text-gray-600">
                We respond to calls about animals in need, whether from shelters, the streets, or emergency situations. Our team provides immediate medical attention and safe transport to our facility.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-secondary-100 rounded-full mb-6">
                <Heart className="h-10 w-10 text-secondary-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-4">2. Rehabilitate</h3>
              <p className="text-gray-600">
                Each animal receives comprehensive medical care, behavioral assessment, and rehabilitation. We work with veterinarians, trainers, and specialists to address all their needs.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-warm-100 rounded-full mb-6">
                <Home className="h-10 w-10 text-warm-600" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-4">3. Rehome</h3>
              <p className="text-gray-600">
                We carefully screen potential adopters and match them with the perfect pet. Our adoption process includes home visits, follow-up support, and lifetime resources for both pet and family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-4xl text-white mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Whether through adoption, volunteering, or donation, you can help us continue saving lives and creating happy endings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/donate" className="bg-white text-primary-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-colors duration-200 shadow-lg hover:shadow-xl text-lg">
              Support Our Work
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

export default AboutPage;
