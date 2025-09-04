import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Shield, Clock, Award, ArrowRight } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: <Car className="w-8 h-8 text-yellow-400" />,
      title: "Premium Fleet",
      description: "Wide selection of well-maintained vehicles for every need"
    },
    {
      icon: <Shield className="w-8 h-8 text-yellow-400" />,
      title: "Fully Insured",
      description: "All vehicles come with comprehensive insurance coverage"
    },
    {
      icon: <Clock className="w-8 h-8 text-yellow-400" />,
      title: "24/7 Service",
      description: "Round-the-clock customer support and roadside assistance"
    },
    {
      icon: <Award className="w-8 h-8 text-yellow-400" />,
      title: "Trusted Partner",
      description: "Years of experience serving satisfied customers"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-900 to-blue-800 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{ 
            backgroundImage: `url('https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop')`
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
            <div className="mb-12 lg:mb-0">
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
                Premium Car Rentals & 
                <span className="text-yellow-400"> Auto Sales</span>
              </h1>
              <p className="text-xl lg:text-2xl mb-8 text-blue-100">
                Your trusted partner for quality vehicles, exceptional service, and unbeatable value
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/rentals"
                  className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-all duration-300 transform hover:scale-105 text-center"
                >
                  Book a Car
                </Link>
                <Link 
                  to="/sales"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all duration-300 text-center"
                >
                  View Cars for Sale
                </Link>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Premium car"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Dayib Auto?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We provide exceptional automotive solutions with a commitment to quality, reliability, and customer satisfaction
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-3 gap-8">
            {/* Car Rentals */}
            <div className="bg-blue-50 p-8 rounded-xl mb-8 lg:mb-0">
              <img 
                src="https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Car Rentals"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Car Rentals</h3>
              <p className="text-gray-600 mb-6">
                Daily, weekly, and monthly rentals with competitive rates and flexible terms
              </p>
              <Link 
                to="/rentals"
                className="inline-flex items-center text-blue-800 font-semibold hover:text-blue-900 transition-colors"
              >
                Explore Rentals <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Car Sales */}
            <div className="bg-yellow-50 p-8 rounded-xl mb-8 lg:mb-0">
              <img 
                src="https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Car Sales"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Car Sales</h3>
              <p className="text-gray-600 mb-6">
                Quality pre-owned and new vehicles with transparent pricing and warranties
              </p>
              <Link 
                to="/sales"
                className="inline-flex items-center text-yellow-600 font-semibold hover:text-yellow-700 transition-colors"
              >
                Browse Cars <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Auto Services */}
            <div className="bg-green-50 p-8 rounded-xl">
              <img 
                src="https://images.pexels.com/photos/4489702/pexels-photo-4489702.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Auto Services"
                className="w-full h-48 object-cover rounded-lg mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">Auto Services</h3>
              <p className="text-gray-600 mb-6">
                Professional maintenance, chauffeur service, and airport transfers
              </p>
              <Link 
                to="/services"
                className="inline-flex items-center text-green-600 font-semibold hover:text-green-700 transition-colors"
              >
                View Services <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contact us today for personalized service and competitive rates
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              to="/contact"
              className="bg-yellow-400 text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-yellow-300 transition-colors"
            >
              Get in Touch
            </Link>
            <a 
              href="tel:+1234567890"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-gray-900 transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;