import React, { useState } from 'react';
import { Heart, CreditCard, Smartphone, ExternalLink, CheckCircle, DollarSign, Users, Home, Shield } from 'lucide-react';

const DonationPage: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');

  const presetAmounts = [25, 50, 100, 250, 500];

  const donationImpact = [
    { amount: 25, description: 'Feeds one pet for a week' },
    { amount: 50, description: 'Covers basic medical care' },
    { amount: 100, description: 'Provides vaccinations for one pet' },
    { amount: 250, description: 'Covers spay/neuter surgery' },
    { amount: 500, description: 'Saves one life from start to finish' }
  ];

  const handleDonation = (method: string) => {
    const amount = selectedAmount || parseFloat(customAmount);
    if (!amount || amount <= 0) {
      alert('Please select or enter a valid donation amount');
      return;
    }

    // In a real application, you would integrate with the respective payment APIs
    switch (method) {
      case 'paypal':
        // PayPal integration would go here
        window.open(`https://www.paypal.com/donate/?hosted_button_id=YOUR_BUTTON_ID&amount=${amount}`, '_blank');
        break;
      case 'paystack':
        // Paystack integration would go here
        alert(`Paystack integration for $${amount} - In production, this would open Paystack payment modal`);
        break;
      case 'cashapp':
        // CashApp integration would go here
        window.open('https://cash.app/$YourCashAppHandle', '_blank');
        break;
      case 'gofundme':
        // GoFundMe integration would go here
        window.open('https://www.gofundme.com/f/your-campaign', '_blank');
        break;
      default:
        alert('Please select a payment method');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="font-display font-bold text-5xl md:text-6xl mb-6">
            Support Our Mission
          </h1>
          <p className="text-xl md:text-2xl text-gray-100 max-w-3xl mx-auto">
            Your donation helps us rescue, rehabilitate, and find loving homes for animals in need. 
            Every dollar makes a difference.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <div className="card p-8">
              <h2 className="font-display font-bold text-3xl text-gray-900 mb-8">
                Make a Donation
              </h2>

              {/* Donation Type */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Donation Type</h3>
                <div className="flex gap-4">
                  <button
                    onClick={() => setDonationType('one-time')}
                    className={`flex-1 py-3 px-6 rounded-lg border-2 transition-colors ${
                      donationType === 'one-time'
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 text-gray-700 hover:border-primary-300'
                    }`}
                  >
                    One-time Donation
                  </button>
                  <button
                    onClick={() => setDonationType('monthly')}
                    className={`flex-1 py-3 px-6 rounded-lg border-2 transition-colors ${
                      donationType === 'monthly'
                        ? 'border-primary-600 bg-primary-50 text-primary-600'
                        : 'border-gray-300 text-gray-700 hover:border-primary-300'
                    }`}
                  >
                    Monthly Donation
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Select Amount</h3>
                <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mb-4">
                  {presetAmounts.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => {
                        setSelectedAmount(amount);
                        setCustomAmount('');
                      }}
                      className={`py-3 px-4 rounded-lg border-2 transition-colors ${
                        selectedAmount === amount
                          ? 'border-primary-600 bg-primary-50 text-primary-600'
                          : 'border-gray-300 text-gray-700 hover:border-primary-300'
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
                
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="number"
                    placeholder="Enter custom amount"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(null);
                    }}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div className="mb-8">
                <h3 className="font-semibold text-lg mb-4">Choose Payment Method</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setSelectedPaymentMethod('paypal')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedPaymentMethod === 'paypal'
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-6 w-6 text-blue-600" />
                      <div className="text-left">
                        <div className="font-semibold">PayPal</div>
                        <div className="text-sm text-gray-600">Secure online payment</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedPaymentMethod('paystack')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedPaymentMethod === 'paystack'
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-6 w-6 text-green-600" />
                      <div className="text-left">
                        <div className="font-semibold">Paystack</div>
                        <div className="text-sm text-gray-600">Credit/Debit cards</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedPaymentMethod('cashapp')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedPaymentMethod === 'cashapp'
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Smartphone className="h-6 w-6 text-green-500" />
                      <div className="text-left">
                        <div className="font-semibold">CashApp</div>
                        <div className="text-sm text-gray-600">Mobile payment</div>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => setSelectedPaymentMethod('gofundme')}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedPaymentMethod === 'gofundme'
                        ? 'border-primary-600 bg-primary-50'
                        : 'border-gray-300 hover:border-primary-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <ExternalLink className="h-6 w-6 text-green-600" />
                      <div className="text-left">
                        <div className="font-semibold">GoFundMe</div>
                        <div className="text-sm text-gray-600">Crowdfunding platform</div>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Donate Button */}
              <button
                onClick={() => handleDonation(selectedPaymentMethod)}
                className="btn-primary w-full text-lg py-4"
                disabled={!selectedPaymentMethod || (!selectedAmount && !customAmount)}
              >
                <Heart className="inline h-6 w-6 mr-2" />
                Donate Now
              </button>

              <div className="mt-6 text-center">
                <div className="flex items-center justify-center space-x-2 text-sm text-gray-600">
                  <Shield className="h-4 w-4" />
                  <span>Your donation is secure and tax-deductible</span>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Impact */}
            <div className="card p-6">
              <h3 className="font-display font-semibold text-xl mb-4">Your Impact</h3>
              <div className="space-y-3">
                {donationImpact.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-gray-600">{item.description}</span>
                    <span className="font-semibold text-primary-600">${item.amount}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Donations */}
            <div className="card p-6">
              <h3 className="font-display font-semibold text-xl mb-4">Recent Donations</h3>
              <div className="space-y-3">
                {[
                  { name: 'Anonymous', amount: 100, time: '2 hours ago' },
                  { name: 'Sarah M.', amount: 50, time: '5 hours ago' },
                  { name: 'Mike & Lisa', amount: 250, time: '1 day ago' },
                  { name: 'Anonymous', amount: 75, time: '2 days ago' },
                ].map((donation, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{donation.name}</div>
                      <div className="text-sm text-gray-500">{donation.time}</div>
                    </div>
                    <div className="font-semibold text-primary-600">${donation.amount}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Ways to Help */}
            <div className="card p-6">
              <h3 className="font-display font-semibold text-xl mb-4">Other Ways to Help</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Volunteer your time</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Home className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Become a foster parent</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Heart className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Adopt a pet</span>
                </div>
                <div className="flex items-center space-x-3">
                  <ExternalLink className="h-5 w-5 text-primary-600" />
                  <span className="text-gray-700">Share our mission</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Donation Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-4xl text-gray-900 mb-6">
              How Your Donations Help
            </h2>
            <p className="text-xl text-gray-600">
              Every dollar goes directly to helping animals in need
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <Heart className="h-8 w-8 text-primary-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">85%</div>
              <div className="text-gray-600">Direct animal care</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary-100 rounded-full mb-4">
                <Shield className="h-8 w-8 text-secondary-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">10%</div>
              <div className="text-gray-600">Facility maintenance</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-warm-100 rounded-full mb-4">
                <Users className="h-8 w-8 text-warm-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">3%</div>
              <div className="text-gray-600">Administrative costs</div>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4">
                <ExternalLink className="h-8 w-8 text-primary-600" />
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-2">2%</div>
              <div className="text-gray-600">Fundraising</div>
            </div>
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
            <p className="text-xl text-gray-600">
              See how your donations have helped save lives
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Buddy',
                story: 'Rescued from a hoarding situation, Buddy received medical care and found his forever home with a loving family.',
                image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=300&fit=crop',
                raised: 500
              },
              {
                name: 'Luna',
                story: 'Luna was found injured on the streets. With your support, she received surgery and is now thriving in her new home.',
                image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=300&fit=crop',
                raised: 750
              },
              {
                name: 'Max',
                story: 'Max was surrendered by his previous family. Thanks to donations, we were able to provide training and find him a perfect match.',
                image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=400&h=300&fit=crop',
                raised: 300
              }
            ].map((story, index) => (
              <div key={index} className="card">
                <img
                  src={story.image}
                  alt={story.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="font-display font-semibold text-xl mb-2">{story.name}</h3>
                  <p className="text-gray-600 mb-4">{story.story}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">Funds raised:</span>
                    <span className="font-semibold text-primary-600">${story.raised}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tax Deduction Info */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center mb-6">
            <CheckCircle className="h-12 w-12 text-white mr-4" />
            <h2 className="font-display font-bold text-3xl text-white">
              Tax-Deductible Donations
            </h2>
          </div>
          <p className="text-xl text-primary-100 mb-8">
            Pets Aid Rescue is a 501(c)(3) nonprofit organization. All donations are tax-deductible 
            to the full extent allowed by law. You'll receive a receipt for your records.
          </p>
          <div className="text-primary-100">
            <p className="font-semibold">Tax ID: 12-3456789</p>
            <p>Questions about tax deductions? Contact us at info@petsaidrescue.org</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DonationPage;
